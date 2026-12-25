/* ============================================
   ЕДИНАЯ СИСТЕМА ЗВУКОВЫХ ЭФФЕКТОВ
============================================ */

(() => {
    const SOUND_PATHS = Object.freeze({
        button: "assets/audio/button.mp3",
        flag: "assets/audio/flag.mp3",
        notification: "assets/audio/notification.mp3"
    });

    const DUPLICATE_WINDOW_MS = 120;

    const player = new Audio();
    player.id = "sfxPlayer";
    player.className = "sfx-player";
    player.preload = "auto";
    player.setAttribute("playsinline", "");
    player.setAttribute("aria-hidden", "true");
    player.style.display = "none";
    document.body.appendChild(player);

    // Предзагружаем файлы, не запуская воспроизведение.
    Object.entries(SOUND_PATHS).forEach(([, src]) => {
        const preloadAudio = new Audio();
        preloadAudio.preload = "auto";
        preloadAudio.src = src;
        preloadAudio.load();
    });

    const queue = [];
    const activeNames = new Set();
    const lastRequestedAt = new Map();

    let currentEntry = null;
    let hasUserInteracted = false;

    function finishEntry(entry) {
        if (!entry || currentEntry !== entry) {
            return;
        }

        currentEntry = null;
        activeNames.delete(entry.name);

        try {
            player.pause();
        } catch (error) {
            console.warn("Не удалось остановить звуковой эффект:", error);
        }

        startNext();
    }

    function startNext() {
        if (currentEntry || queue.length === 0) {
            return;
        }

        const entry = queue.shift();
        currentEntry = entry;

        try {
            player.src = SOUND_PATHS[entry.name];
            player.currentTime = 0;

            const playPromise = player.play();

            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(error => {
                    console.warn(
                        "Не удалось воспроизвести звуковой эффект:",
                        entry.name,
                        error
                    );
                    finishEntry(entry);
                });
            }
        } catch (error) {
            console.warn(
                "Не удалось воспроизвести звуковой эффект:",
                entry.name,
                error
            );
            finishEntry(entry);
        }
    }

    function playSound(name) {
        if (!SOUND_PATHS[name] || !hasUserInteracted) {
            return false;
        }

        const now =
            typeof performance !== "undefined" &&
            typeof performance.now === "function"
                ? performance.now()
                : Date.now();
        const lastRequested = lastRequestedAt.get(name);

        if (
            activeNames.has(name) ||
            (typeof lastRequested === "number" &&
                now - lastRequested < DUPLICATE_WINDOW_MS)
        ) {
            return false;
        }

        lastRequestedAt.set(name, now);
        queue.push({ name });
        activeNames.add(name);
        startNext();

        return true;
    }

    function markUserInteraction(event) {
        if (event.isTrusted) {
            hasUserInteracted = true;
        }
    }

    ["pointerdown", "touchstart", "keydown", "click"].forEach(eventName => {
        document.addEventListener(eventName, markUserInteraction, true);
    });

    document.addEventListener(
        "click",
        event => {
            if (event.isTrusted) {
                hasUserInteracted = true;
            }

            if (!(event.target instanceof Element)) {
                return;
            }

            const button = event.target.closest("button");

            if (!button) {
                return;
            }

            if (
                button.disabled ||
                button.getAttribute("aria-disabled") === "true"
            ) {
                return;
            }

            playSound("button");
        },
        true
    );

    document.addEventListener(
        "submit",
        event => {
            if (event.isTrusted) {
                hasUserInteracted = true;
            }

            if (!(event.target instanceof HTMLFormElement)) {
                return;
            }

            const submitter = event.submitter;

            if (
                submitter &&
                (submitter.disabled ||
                    submitter.getAttribute("aria-disabled") === "true")
            ) {
                return;
            }

            playSound("button");
        },
        true
    );

    player.addEventListener("ended", () => {
        finishEntry(currentEntry);
    });

    player.addEventListener("error", () => {
        if (!currentEntry) {
            return;
        }

        console.warn(
            "Ошибка загрузки звукового эффекта:",
            currentEntry.name
        );
        finishEntry(currentEntry);
    });

    window.SoundEffects = Object.freeze({
        play: playSound,
        getState() {
            return {
                activated: hasUserInteracted,
                current: currentEntry ? currentEntry.name : null,
                queue: queue.map(entry => entry.name)
            };
        }
    });
})();
