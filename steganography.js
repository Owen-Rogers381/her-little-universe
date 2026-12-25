
(() => {
    const MAGIC = [76, 85, 83, 84]; // Служебная метка LUST
    const HEADER_SIZE = 8;

    // Загружаем изображение из файла или по адресу.
    function loadImage(source) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            let objectUrl = null;

            if (source instanceof Blob) {
                objectUrl = URL.createObjectURL(source);
                image.src = objectUrl;
            } else {
                image.src = source;
            }

            image.onload = () => {
                if (objectUrl) URL.revokeObjectURL(objectUrl);
                resolve(image);
            };

            image.onerror = () => {
                if (objectUrl) URL.revokeObjectURL(objectUrl);
                reject(new Error("Не удалось открыть изображение."));
            };
        });
    }

    // Преобразуем изображение в данные Canvas.
    async function getImageData(source) {
        const image = await loadImage(source);
        const canvas = document.createElement("canvas");

        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const context = canvas.getContext("2d", {
            willReadFrequently: true
        });

        if (!context) {
            throw new Error("Не удалось создать область обработки изображения.");
        }

        context.drawImage(image, 0, 0);

        return {
            canvas,
            context,
            imageData: context.getImageData(
                0, 0, canvas.width, canvas.height
            )
        };
    }

    // Преобразуем число в последовательность битов.
    function byteToBits(byte) {
        const bits = [];

        for (let i = 7; i >= 0; i--) {
            bits.push((byte >> i) & 1);
        }

        return bits;
    }

    // Записываем сообщение в PNG.
    async function embedText(source, message) {
        if (typeof message !== "string" || !message.length) {
            throw new Error("Введите текст для сокрытия.");
        }

        const { canvas, context, imageData } =
            await getImageData(source);

        const messageBytes = new TextEncoder().encode(message);

        const header = [
            ...MAGIC,
            (messageBytes.length >>> 24) & 255,
            (messageBytes.length >>> 16) & 255,
            (messageBytes.length >>> 8) & 255,
            messageBytes.length & 255
        ];

        const allBytes = [...header, ...messageBytes];
        const bits = allBytes.flatMap(byteToBits);

        const availableBits =
            imageData.width * imageData.height * 3;

        if (bits.length > availableBits) {
            throw new Error("Сообщение слишком большое для этой фотографии.");
        }

        let bitIndex = 0;

        for (let i = 0; i < imageData.data.length && bitIndex < bits.length; i++) {
            // Пропускаем альфа-канал.
            if (i % 4 === 3) continue;

            imageData.data[i] =
                (imageData.data[i] & 254) | bits[bitIndex];

            bitIndex++;
        }

        context.putImageData(imageData, 0, 0);

        return new Promise((resolve, reject) => {
            canvas.toBlob(blob => {
                if (blob) resolve(blob);
                else reject(new Error("Не удалось создать PNG-файл."));
            }, "image/png");
        });
    }

    // Извлекаем скрытое сообщение из PNG.
    async function extractText(source) {
        const { imageData } = await getImageData(source);
        const data = imageData.data;

        const totalBits =
            imageData.width * imageData.height * 3;

        let bitIndex = 0;

        function readByte() {
            let byte = 0;

            for (let i = 0; i < 8; i++) {
                if (bitIndex >= totalBits) {
                    throw new Error("Изображение не содержит полного сообщения.");
                }

                const pixelIndex = Math.floor(bitIndex / 3) * 4;
                const channelIndex = bitIndex % 3;

                const bit = data[pixelIndex + channelIndex] & 1;

                byte = (byte << 1) | bit;
                bitIndex++;
            }

            return byte;
        }

        const header = [];

        for (let i = 0; i < HEADER_SIZE; i++) {
            header.push(readByte());
        }

        // Проверяем служебную метку.
        for (let i = 0; i < MAGIC.length; i++) {
            if (header[i] !== MAGIC[i]) {
                throw new Error("Скрытое послание не найдено.");
            }
        }

        const length =
            header[4] * 16777216 +
            header[5] * 65536 +
            header[6] * 256 +
            header[7];

        const remainingBits = totalBits - bitIndex;

        if (length * 8 > remainingBits) {
            throw new Error("Данные сообщения повреждены или неполны.");
        }

        const messageBytes = [];

        for (let i = 0; i < length; i++) {
            messageBytes.push(readByte());
        }

        try {
            return new TextDecoder("utf-8", {
                fatal: true
            }).decode(new Uint8Array(messageBytes));
        } catch {
            throw new Error("Не удалось прочитать текст сообщения.");
        }
    }

    // Делаем функции доступными для остальных файлов сайта.
    window.Steganography = {
        embedText,
        extractText
    };
})();
