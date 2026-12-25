/* ============================================
   МАЛЕНЬКАЯ ВСЕЛЕННАЯ
   Главный JavaScript-файл
============================================ */


/* ============================================
   1. ПОЛУЧЕНИЕ HTML-ЭЛЕМЕНТОВ
============================================ */

const screens = {
    welcome: document.getElementById("welcomeScreen"),
    letter: document.getElementById("letterSection"),
    map: document.getElementById("memoryMap")
};

const startButton = document.getElementById("startButton");
const openMapButton = document.getElementById("openMapButton");

const backToWelcome = document.getElementById("backToWelcome");
const backToLetter = document.getElementById("backToLetter");

const memoryDetail = document.getElementById("memoryDetail");
const memoryNodes = document.querySelectorAll(".memory-node");
const chapterTwoEnvelopeTemplate =
    document.getElementById("chapterTwoEnvelopeTemplate");
const chapterTwoLetterTemplate =
    document.getElementById("chapterTwoLetterTemplate");
const labAccessButton = document.getElementById("labAccessButton");
const labAccessIcon = document.querySelector(".lab-access-icon");
const labAccessDescription = document.getElementById("labAccessDescription");
const labAccessState = document.getElementById("labAccessState");
const labUnlockToast = document.getElementById("labUnlockToast");
const closeLabUnlockToast = document.getElementById("closeLabUnlockToast");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const memoryModal = document.getElementById("memoryModal");
const memoryModalDialog = memoryModal.querySelector(".memory-modal-dialog");
const closeMemoryModal = document.getElementById("closeMemoryModal");
const memoryModalBackdrop = document.getElementById("memoryModalBackdrop");
const chapterLockModal = document.getElementById("chapterLockModal");
const chapterLockBackdrop = document.getElementById("chapterLockBackdrop");
const closeChapterLockButton = document.getElementById("closeChapterLock");
const chapterUnlockForm = document.getElementById("chapterUnlockForm");
const chapterFlagInput = document.getElementById("chapterFlagInput");
const chapterLockMessage = document.getElementById("chapterLockMessage");
const chapterLockError = document.getElementById("chapterLockError");

const albumAccessButton = document.getElementById("albumAccessButton");
const albumAccessDescription = document.getElementById("albumAccessDescription");
const albumAccessState = document.getElementById("albumAccessState");
const albumModal = document.getElementById("albumModal");
const albumBackdrop = document.getElementById("albumBackdrop");
const closeAlbumModal = document.getElementById("closeAlbumModal");

const albumLock = document.getElementById("albumLock");
const albumInterface = document.getElementById("albumInterface");
const albumUnlockForm = document.getElementById("albumUnlockForm");
const albumFlagInput = document.getElementById("albumFlagInput");
const albumUnlockError = document.getElementById("albumUnlockError");

const openProgressResetButton = document.getElementById("openProgressReset");
const progressResetModal = document.getElementById("progressResetModal");
const progressResetBackdrop = document.getElementById("progressResetBackdrop");
const confirmProgressResetButton = document.getElementById("confirmProgressReset");
const cancelProgressResetButton = document.getElementById("cancelProgressReset");
const progressResetError = document.getElementById("progressResetError");


/* ============================================
   2. ПРОВЕРКА НЕОБХОДИМЫХ ЭЛЕМЕНТОВ
============================================ */

const requiredElements = [
    screens.welcome,
    screens.letter,
    screens.map,
    startButton,
    openMapButton,
    backToWelcome,
    backToLetter,
    memoryDetail,
    memoryModalDialog,
    chapterTwoEnvelopeTemplate,
    chapterTwoLetterTemplate,
    progressText,
    progressFill,
    memoryModal,
    closeMemoryModal,
    memoryModalBackdrop,
    chapterLockModal,
    chapterLockBackdrop,
    closeChapterLockButton,
    chapterUnlockForm,
    chapterFlagInput,
    chapterLockMessage,
    chapterLockError,
    labAccessButton,
    labAccessIcon,
    labAccessDescription,
    labAccessState,
    labUnlockToast,
    closeLabUnlockToast,
    albumAccessButton,
    albumAccessDescription,
    albumAccessState,
    albumModal,
    albumBackdrop,
    closeAlbumModal,
    albumLock,
    albumInterface,
    albumUnlockForm,
    albumFlagInput,
    albumUnlockError,
    openProgressResetButton,
    progressResetModal,
    progressResetBackdrop,
    confirmProgressResetButton,
    cancelProgressResetButton,
    progressResetError
];

if (requiredElements.some(element => !element)) {
    console.error(
        "Ошибка: некоторые HTML-элементы не найдены. Проверьте их id."
    );
}


/* ============================================
   3. ДАННЫЕ ВОСПОМИНАНИЙ
============================================ */

const memories = {

    1: {
        label: "ВОСПОМИНАНИЕ № 01",
        title: "С чего всё началось?",

        text: `15 сентября.

Обычный день, который стал началом чего-то особенного.

Именно тогда я написал тебе. И, пожалуй, с этого сообщения началась новая глава нашей истории.`,

        footer: "Найден первый фрагмент ♡"
    },

    2: {
        label: "ВОСПОМИНАНИЕ № 02",
        title: "Начало нашей истории",

        text: `1 ноября.

День, когда на моё предложение ты ответила: «давай».

С этого момента наша история получила новую главу.`,

        footer: "Найден второй фрагмент ♡"
    },

    3: {
        label: "ВОСПОМИНАНИЕ № 03",
        title: "На одной частоте",

        text: `Два сигнала. Одна история.

Совместный просмотр аниме, когда расстояние казалось длинее, чем обычно. Не важно, сколько километров было между экранами: на несколько серий мы снова оказались рядом.`,

        footer: "Найден третий фрагмент ♡"
    },

    4: {
        label: "ВОСПОМИНАНИЕ № 04",
        title: "Один танец",

        text: "",

        footer: "Воспоминание"
    },

    5: {
        label: "ГЛАВА 05 · ФИНАЛ",
        title: "За пределами архива",

        text: "История не заканчивается последней страницей",

        footer: "Продолжение следует…"
    }

};


/* ============================================
   СИСТЕМА ФЛАГОВ И ПРОГРЕССА
============================================ */

const STORAGE_KEY = "littleUniverseProgress";
const LAB_NOTICE_KEY = "littleUniverseLabNotice";
const ALBUM_ACCESS_KEY = "littleUniverseAlbumUnlocked";
const LAB_ACCESS_KEY = "littleUniverseLabUnlocked";

const PROJECT_PROGRESS_KEYS = [
    STORAGE_KEY,
    LAB_ACCESS_KEY,
    ALBUM_ACCESS_KEY,
    LAB_NOTICE_KEY,
    "littleUniverseLabNoticeShown"
];

const unlockedChapters = new Set([1]);

const foundFlags = new Set();
let labNoticeShownThisPage = false;

let activeChapter = null;


/* Все задания и их флаги */

const challenges = {
    first: {
        flag: "LU{first_secret}",
        chapter: 2
    },

    hiddenMessage: {
        flag: "LU{hidden_message}",
        chapter: 3
    },

    oneFrequency: {
        flag: "LU{one_frequency}",
        chapter: 4
    },

    ourDance: {
        flag: "LU{our_dance}",
        chapter: 5
    }
};


const chapterRequirements = {
    2: { challengeId: "first", flag: challenges.first.flag },
    3: { challengeId: "hiddenMessage", flag: challenges.hiddenMessage.flag },
    4: { challengeId: "oneFrequency", flag: challenges.oneFrequency.flag },
    5: { challengeId: "ourDance", flag: challenges.ourDance.flag }
};

let chapterToUnlock = null;


/* Загружаем сохранённый прогресс */

function loadProgress() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return;
        }

        const progress = JSON.parse(saved);

        if (!Array.isArray(progress.unlockedChapters)) {
            return;
        }
        if (Array.isArray(progress.foundFlags)) {
    progress.foundFlags.forEach(flag => {
        if (typeof flag === "string") {
            foundFlags.add(flag);
        }
    });
}

        progress.unlockedChapters.forEach(chapterId => {

            const id = Number(chapterId);

            if (
                Number.isInteger(id) &&
                id >= 1 &&
                id <= Object.keys(memories).length
            ) {
                unlockedChapters.add(id);
            }

        });

    } catch (error) {

        console.error(
            "Не удалось загрузить прогресс:",
            error
        );

    }

}


/* Сохраняем прогресс */

function saveProgress() {
    try {
        const progress = {
            unlockedChapters: [...unlockedChapters],
            foundFlags: [...foundFlags]
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progress)
        );

    } catch (error) {
        console.error(
            "Не удалось сохранить прогресс:",
            error
        );
    }
}


/* ============================================
   5. ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
============================================ */

function showScreen(screenName) {

    const targetScreen = screens[screenName];

    if (!targetScreen) {

        console.error(
            "Неизвестный экран:",
            screenName
        );

        return;
    }

    Object.values(screens).forEach(screen => {

        screen.hidden = true;

        screen.classList.remove("screen-enter");

    });

    targetScreen.hidden = false;

    void targetScreen.offsetWidth;

    targetScreen.classList.add("screen-enter");

    window.scrollTo(0, 0);

}


/* ============================================
   6. НАВИГАЦИЯ
============================================ */

startButton.addEventListener("click", () => {

    showScreen("letter");

});


backToWelcome.addEventListener("click", () => {

    showScreen("welcome");

});


openMapButton.addEventListener("click", () => {

    showScreen("map");

    if (foundFlags.has(challenges.hiddenMessage.flag)) {
        showLabUnlockNotice();
    }

});


function closeChapterLock() {
    chapterLockModal.hidden = true;
    chapterToUnlock = null;
    document.body.classList.remove("modal-open");
}


function openChapterLock(chapterId) {
    chapterToUnlock = chapterId;
    chapterFlagInput.value = "";
    chapterLockError.textContent = "";

    const requirement = chapterRequirements[chapterId];
    chapterLockMessage.textContent = requirement
        ? "Чтобы продолжить историю, введи флаг, найденный в предыдущей главе"
        : "Для этой главы пока не предусмотрен флаг из предыдущей главы.";

    chapterLockModal.hidden = false;
    document.body.classList.add("modal-open");

    if (requirement) {
        chapterFlagInput.focus();
    }
}


function hasPersistedFlag(flag) {
    try {
        const savedProgress = localStorage.getItem(STORAGE_KEY);
        const progress = savedProgress ? JSON.parse(savedProgress) : null;

        return Array.isArray(progress?.foundFlags) &&
            progress.foundFlags.includes(flag);
    } catch (error) {
        console.error("Не удалось проверить сохранённые флаги:", error);
        return false;
    }
}


chapterUnlockForm.addEventListener("submit", event => {
    event.preventDefault();

    const requirement = chapterRequirements[chapterToUnlock];

    if (!requirement) {
        chapterLockError.textContent =
            "Флаг для открытия этой главы пока не задан.";
        return;
    }

    const enteredFlag = chapterFlagInput.value.trim();

    if (
        enteredFlag !== requirement.flag ||
        !foundFlags.has(requirement.flag) ||
        !hasPersistedFlag(requirement.flag)
    ) {
        chapterLockError.textContent =
            "Флаг не подходит или ещё не сохранён в найденных.";
        return;
    }

    const chapterId = chapterToUnlock;
    unlockChapter(chapterId);
    closeChapterLock();
    showMemory(chapterId);
});


chapterFlagInput.addEventListener("input", () => {
    chapterLockError.textContent = "";
});

closeChapterLockButton.addEventListener("click", closeChapterLock);
chapterLockBackdrop.addEventListener("click", closeChapterLock);


labAccessButton.addEventListener("click", () => {

    if (!foundFlags.has(challenges.hiddenMessage.flag)) {
        syncLabAccessButton();
        return;
    }

    window.location.href = "tools/encode.html";

});


closeLabUnlockToast.addEventListener("click", () => {

    labUnlockToast.hidden = true;

});


backToLetter.addEventListener("click", () => {

    closeMemory();

    showScreen("letter");

});


/* ============================================
   7. СОЗДАНИЕ ПЕРВОЙ ЗАГАДКИ
============================================ */

function createFirstChallenge() {

    const challenge = document.createElement("div");

    challenge.className = "challenge";


    const divider = document.createElement("div");

    divider.className = "challenge-divider";


    const label = document.createElement("span");

    label.className = "detail-label";

    label.textContent = "НЕБОЛЬШАЯ ЗАГАДКА";


    const title = document.createElement("h3");

    title.textContent = "А что здесь написано?";


    const description = document.createElement("p");

    description.className = "challenge-description";

    description.textContent =
        "Иногда для понимания целого мира достаточно знать всего два иероглифа.";


    const phrase = document.createElement("div");

    phrase.className = "chinese-phrase";

    phrase.textContent = "你好";


    const inputLabel = document.createElement("label");

    inputLabel.htmlFor = "answerInput";

    inputLabel.textContent = "Введи перевод:";


    const input = document.createElement("input");

    input.type = "text";

    input.id = "answerInput";

    input.placeholder = "Твой ответ...";

    input.autocomplete = "off";


    const button = document.createElement("button");

    button.className = "map-button";

    button.textContent = "Проверить ответ";


    const feedback = document.createElement("p");

    feedback.className = "challenge-feedback";

    feedback.setAttribute("aria-live", "polite");


    // Если загадка уже решена, показываем это

    if (unlockedChapters.has(2)) {

        feedback.textContent =
            "Ты уже нашла этот секрет! 你好 — «Привет» ♡";

        feedback.className =
            "challenge-feedback success";

    }


    // Проверка кнопкой

    button.addEventListener("click", () => {

        checkFirstAnswer(input, feedback, button);

    });


    // Проверка клавишей Enter

    input.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            checkFirstAnswer(input, feedback, button);

        }

    });


    challenge.append(
        divider,
        label,
        title,
        description,
        phrase,
        inputLabel,
        input,
        button,
        feedback
    );


    return challenge;

}
/* ============================================
   8. СОЗДАНИЕ ЗАГАДКИ СО СКРЫТЫМ ПОСЛАНИЕМ
============================================ */

function createHiddenMessageChallenge() {

    const challenge = document.createElement("div");

    challenge.className = "challenge";


    const divider = document.createElement("div");

    divider.className = "challenge-divider";


    const label = document.createElement("span");

    label.className = "detail-label";

    label.textContent = "СКРЫТОЕ ПОСЛАНИЕ";


    const title = document.createElement("h3");

    title.textContent = "Между строк";


    const description = document.createElement("p");

    description.className = "challenge-description";

    description.textContent =
        "Некоторые воспоминания хранят больше, чем кажется на первый взгляд. Попробуй найти то, что скрывается на этой фотографии.";


    const image = document.createElement("img");

    image.src = "assets/images/glina_poslanie.png";

    image.alt = "Фотография с гончарного мастер-класса";

    image.className = "hidden-message-image";
    const imageContainer = document.createElement("div");
imageContainer.className = "hidden-message-container";

const scanLine = document.createElement("div");
scanLine.className = "scan-line";

const revealedMessage = document.createElement("div");
revealedMessage.className = "revealed-message";
const potteryQuestion = document.createElement("div");
potteryQuestion.className = "pottery-question";
potteryQuestion.hidden = true;

const questionText = document.createElement("p");
questionText.textContent =
    "В тот день из одного материала появились две разные вещи. Одна могла хранить что-то внутри, а другая — стать частью сервировки стола. Посмотри внимательнее на фотографии. Что мы создали своими руками?";

const answerInput = document.createElement("input");
answerInput.type = "text";
answerInput.placeholder = "Твой ответ...";
answerInput.className = "pottery-answer";

const answerButton = document.createElement("button");
answerButton.className = "map-button";
answerButton.textContent = "Ответить";

potteryQuestion.append(
    questionText,
    answerInput,
    answerButton
);
let challengeSolved = foundFlags.has(challenges.hiddenMessage.flag);

answerButton.addEventListener("click", () => {
    if (challengeSolved) {
        return;
    }

    const answer = answerInput.value
        .toLowerCase()
        .replace(/[ё]/g, "е")
        .replace(/[^а-я]/g, "");

    const correctAnswers = [
        "горшокитарелка",
        "тарелкаигоршок"
    ];

    if (correctAnswers.includes(answer)) {
        const success = submitFlag(
            "hiddenMessage",
            "LU{hidden_message}"
        );

        if (success) {
            challengeSolved = true;
            answerButton.disabled = true;
            potteryQuestion.replaceChildren();
            potteryQuestion.appendChild(
                createChapterTwoSuccessBlock()
            );
        }
    } else {
        feedback.textContent =
            "Попробуй ещё раз. Подсказка совсем рядом — на фотографии.";
    }
});

    const extractButton = document.createElement("button");

    extractButton.className = "map-button hidden-message-button";

    extractButton.textContent = "Найти скрытое послание";
    extractButton.addEventListener("click", async () => {
    extractButton.disabled = true;
    feedback.textContent = "Ищем то, что скрыто между строк...";
    imageContainer.classList.add("scanning");

    try {
        const message = await Steganography.extractText(
            "assets/images/glina_poslanie.png"
        );

        if (!message) {
            throw new Error("Послание не найдено");
        }

        revealedMessage.textContent = message;

await new Promise(resolve => setTimeout(resolve, 3000));

imageContainer.classList.remove("scanning");
revealedMessage.classList.add("visible");

feedback.textContent = "Послание найдено.";
potteryQuestion.hidden = false;
potteryQuestion.classList.add("question-visible");
        feedback.classList.add("visible");
    } catch (error) {
        feedback.textContent =
            "Не удалось найти послание. Возможно, фотография выбрана неверно.";
        extractButton.disabled = false;
        console.error(error);
    }
});


    const feedback = document.createElement("p");

    feedback.className = "challenge-feedback";

    feedback.setAttribute("aria-live", "polite");

    if (challengeSolved) {
        extractButton.hidden = true;
        extractButton.disabled = true;
        feedback.hidden = true;
        potteryQuestion.hidden = false;
        potteryQuestion.classList.add("question-visible");
        potteryQuestion.replaceChildren(
            createChapterTwoSuccessBlock()
        );
    }


   imageContainer.append(
    image,
    scanLine,
    revealedMessage
);

challenge.append(
    divider,
    label,
    title,
    description,
    imageContainer,
    extractButton,
    feedback,
    potteryQuestion
);


    return challenge;

}


function createChapterTwoSuccessBlock() {

    const successBlock = document.createElement("div");
    successBlock.className = "challenge-result";

    const successMessage = document.createElement("p");
    successMessage.textContent =
        "Кажется, у нас получилось сохранить этот день не только в памяти.";

    const flagCaption = document.createElement("p");
    flagCaption.className = "flag-caption";
    flagCaption.textContent = "ТВОЯ НАХОДКА";

    const flagCode = document.createElement("div");
    flagCode.className = "flag-code";
    flagCode.textContent = "LU{hidden_message}";

    successBlock.append(
        successMessage,
        flagCaption,
        flagCode,
        createChapterTwoEnvelope()
    );

    return successBlock;

}


function createChapterTwoEnvelope() {

    const envelope =
        chapterTwoEnvelopeTemplate.content.firstElementChild.cloneNode(true);
    const letter =
        chapterTwoLetterTemplate.content.firstElementChild.cloneNode(true);
    const trigger =
        envelope.querySelector(".chapter-two-envelope-trigger");
    const letterSlot =
        envelope.querySelector(".chapter-two-letter-slot");

    letterSlot.appendChild(letter);

    let hasOpened = false;

    trigger.addEventListener("click", () => {

        if (hasOpened) {
            return;
        }

        hasOpened = true;
        trigger.disabled = true;
        trigger.setAttribute("aria-expanded", "true");
        envelope.classList.add("is-opening");

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const letterDelay = reduceMotion ? 0 : 360;

        window.setTimeout(() => {
            letter.setAttribute("aria-hidden", "false");
            envelope.classList.add("letter-emerging");

            window.setTimeout(() => {
                letter.focus({ preventScroll: true });
                letter.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "center"
                });
            }, reduceMotion ? 40 : 1100);

        }, letterDelay);

        window.setTimeout(() => {
            envelope.classList.add("envelope-fading");
        }, reduceMotion ? 50 : 1650);

    });

    return envelope;

}


/* ============================================
   8. ПРОВЕРКА ОТВЕТА НА ЗАГАДКУ
============================================ */


function checkFirstAnswer(input, feedback, button) {

    if (feedback.querySelector(".flag-success")) {
        return;
    }

    const answer = input.value
        .trim()
        .toLowerCase()
        .replaceAll("ё", "е");

    if (answer === "привет") {

        const success = submitFlag(
            "first",
            "LU{first_secret}"
        );

        if (success) {

            feedback.innerHTML = `
                <div class="flag-success">
                    <p class="flag-success-title">
                        Секрет найден! ♡
                    </p>

                    <p>
                        Ты правильно перевела 你好 —
                        это «Привет».
                    </p>

                    <p class="flag-caption">
                        ТВОЙ ПЕРВЫЙ ФЛАГ
                    </p>

                    <div class="flag-code">
                        LU{first_secret}
                    </div>

                    <p class="flag-unlocked">
                        Флаг сохранён в «Моих находках».
                    </p>
                </div>
            `;

            feedback.className =
                "challenge-feedback success";

            input.disabled = true;
            button.disabled = true;

        }

    } else {

        feedback.textContent =
            "Пока не совсем. Попробуй ещё раз.";

        feedback.className =
            "challenge-feedback error";

    }

}



/* ============================================
   9. ОТКРЫТИЕ НОВЫХ ГЛАВ
============================================ */

function unlockChapter(chapterId) {

    if (unlockedChapters.has(chapterId)) {

        return;

    }

    unlockedChapters.add(chapterId);

    saveProgress();

    syncChapterNodes();

    updateProgress();

    window.SoundEffects?.play("notification");

}
/* ============================================
   УНИВЕРСАЛЬНАЯ ПРОВЕРКА ФЛАГОВ
============================================ */

function submitFlag(challengeId, enteredFlag) {

    const challenge = challenges[challengeId];

    if (!challenge) {
        console.error("Задание не найдено:", challengeId);
        return false;
    }

    // Нормализуем введённый флаг
    const normalizedFlag = enteredFlag.trim();

    // Проверяем ответ
    if (normalizedFlag !== challenge.flag) {
        return false;
    }

    // Проверяем, не был ли флаг найден раньше
    if (foundFlags.has(challenge.flag)) {
        renderCollection();
        return true;
    }

    // Засчитываем флаг
    foundFlags.add(challenge.flag);

    // Сохраняем результат
    saveProgress();

    // Обновляем журнал, даже если он сейчас закрыт
    renderCollection();

    syncLabAccessButton();
    syncAlbumAccessButton();

    window.SoundEffects?.play("flag");

    if (challengeId === "hiddenMessage") {
        showLabUnlockNotice();
    }

    console.log("Найден флаг:", challenge.flag);

    return true;
}


function syncLabAccessButton() {

    const isUnlocked =
        foundFlags.has(challenges.hiddenMessage.flag);

    labAccessButton.disabled = !isUnlocked;
    labAccessButton.classList.toggle("is-locked", !isUnlocked);
    labAccessButton.classList.toggle("is-unlocked", isUnlocked);

    labAccessIcon.textContent = isUnlocked ? "✧" : "⌑";
    labAccessDescription.textContent = isUnlocked
        ? "Нажми, чтобы перейти к лаборатории"
        : "Откроется после прохождения второй главы";
    labAccessState.textContent = isUnlocked ? "ОТКРЫТА" : "ЗАКРЫТА";

}


function syncAlbumAccessButton() {

    const isUnlocked =
        foundFlags.has(challenges.oneFrequency.flag);

    albumAccessButton.disabled = !isUnlocked;
    albumAccessButton.classList.toggle("is-locked", !isUnlocked);
    albumAccessButton.classList.toggle("is-unlocked", isUnlocked);

    albumAccessDescription.textContent = isUnlocked
        ? "Нажми, чтобы открыть альбом"
        : "Откроется после прохождения третьей главы";
    albumAccessState.textContent = isUnlocked ? "ОТКРЫТ" : "ЗАКРЫТ";

}


function showLabUnlockNotice() {

    if (labNoticeShownThisPage) {
        return;
    }

    try {

        if (localStorage.getItem(LAB_NOTICE_KEY) === "true") {
            labNoticeShownThisPage = true;
            return;
        }

        localStorage.setItem(LAB_NOTICE_KEY, "true");

    } catch (error) {

        console.error(
            "Не удалось сохранить состояние уведомления:",
            error
        );

    }

    labNoticeShownThisPage = true;
    labUnlockToast.hidden = false;

    window.SoundEffects?.play("notification");

    window.setTimeout(() => {
        labUnlockToast.hidden = true;
    }, 7000);

}


/* Синхронизация кнопок карты */

function syncChapterNodes() {

    memoryNodes.forEach(node => {

        const chapterId = Number(node.dataset.chapter);

        const isUnlocked =
            unlockedChapters.has(chapterId);


        node.disabled = false;
        node.removeAttribute("aria-disabled");

        node.classList.toggle(
            "locked",
            !isUnlocked
        );

    });

}


/* ============================================
   10. ОТКРЫТИЕ ВСПЛЫВАЮЩЕГО ОКНА
============================================ */

function openMemoryModal() {

    memoryModal.hidden = false;

    document.body.classList.add("modal-open");

}


/* Закрытие окна */

function closeMemory() {

    if (!memoryModal) {
        return;
    }

    const chapterFourAudio = memoryDetail.querySelector(".chapter-four-audio");

    if (chapterFourAudio) {
        chapterFourAudio.pause();
    }

    memoryModal.hidden = true;

    document.body.classList.remove("modal-open");

}
const collectionModal = document.getElementById("collectionModal");
const collectionList = document.getElementById("collectionList");

const openCollectionButton = document.getElementById("openCollection");
const closeCollectionButton = document.getElementById("closeCollection");
const collectionBackdrop = document.getElementById("collectionBackdrop");


const flagDescriptions = {
    "LU{first_secret}": {
        title: "Первое слово",
        description: "Небольшое знакомство с китайским языком."
    },
    "LU{hidden_message}": {
        title: "Маленькая мастерская",
        description: "Секрет, найденный в воспоминании о гончарном мастер-класса."
    },
    "LU{one_frequency}": {
        title: "На одной частоте",
        description: "Связь восстановлена через запись аниме-вечера на расстоянии."
    },
    "LU{our_dance}": {
        title: "Один танец",
        description: "Воспоминание о выпускном вальсе, найденное в четвёртой главе."
    }
};


function renderCollection() {

    collectionList.innerHTML = "";

    if (foundFlags.size === 0) {
        collectionList.innerHTML = `
            <p class="collection-empty">
                Пока здесь тихо. Но впереди ещё много открытий ♡
            </p>
        `;
        return;
    }

    foundFlags.forEach(flag => {

        const details = flagDescriptions[flag] || {
            title: "Неизвестный секрет",
            description: "Одно из маленьких открытий."
        };

        const entry = document.createElement("div");
        entry.className = "collection-entry";

        const title = document.createElement("h3");
        title.textContent = details.title;

        const description = document.createElement("p");
        description.textContent = details.description;

        const flagElement = document.createElement("div");
        flagElement.className = "collection-flag";
        flagElement.textContent = flag;

        entry.append(title, description, flagElement);
        collectionList.appendChild(entry);
    });
}


function openCollection() {
    renderCollection();
    collectionModal.hidden = false;
}


function closeCollection() {
    collectionModal.hidden = true;
}


openCollectionButton.addEventListener("click", openCollection);
closeCollectionButton.addEventListener("click", closeCollection);
collectionBackdrop.addEventListener("click", closeCollection);


function closeProgressResetDialog() {
    progressResetModal.hidden = true;
    document.body.classList.remove("modal-open");
}


openProgressResetButton.addEventListener("click", () => {
    progressResetError.textContent = "";
    progressResetModal.hidden = false;
    document.body.classList.add("modal-open");
});

cancelProgressResetButton.addEventListener("click", closeProgressResetDialog);
progressResetBackdrop.addEventListener("click", closeProgressResetDialog);

confirmProgressResetButton.addEventListener("click", () => {
    try {
        PROJECT_PROGRESS_KEYS.forEach(key => {
            localStorage.removeItem(key);
        });
    } catch (error) {
        progressResetError.textContent =
            "Не удалось очистить сохранённый прогресс. Попробуй ещё раз.";
        console.error("Не удалось сбросить прогресс:", error);
        return;
    }

    unlockedChapters.clear();
    unlockedChapters.add(1);
    foundFlags.clear();
    labNoticeShownThisPage = false;
    activeChapter = null;

    closeMemory();
    closeCollection();
    closeAlbum();
    labUnlockToast.hidden = true;
    progressResetModal.hidden = true;
    document.body.classList.remove("modal-open");

    syncChapterNodes();
    syncLabAccessButton();
    syncAlbumAccessButton();
    updateProgress();
    renderCollection();
    showScreen("map");
});


/* Кнопка закрытия */

closeMemoryModal.addEventListener("click", closeMemory);


/* Нажатие на затемнённый фон */

memoryModalBackdrop.addEventListener("click", closeMemory);


/* Закрытие клавишей Escape */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        !memoryModal.hidden
    ) {

        closeMemory();

    }

    if (
        event.key === "Escape" &&
        albumModal &&
        !albumModal.hidden
    ) {

        closeAlbum();

    }

    if (
        event.key === "Escape" &&
        !progressResetModal.hidden
    ) {

        closeProgressResetDialog();

    }

    if (
        event.key === "Escape" &&
        !chapterLockModal.hidden
    ) {

        closeChapterLock();

    }
});


/* ============================================
   11. ОТОБРАЖЕНИЕ ВОСПОМИНАНИЙ
============================================ */

function showMemory(chapterId) {

    if (!unlockedChapters.has(chapterId)) {

        return;

    }


    const memory = memories[chapterId];


    if (!memory) {

        console.error(
            "Воспоминание не найдено:",
            chapterId
        );

        return;

    }


    activeChapter = chapterId;
    memoryModal.classList.toggle(
        "frequency-memory-modal",
        chapterId === 3
    );
    memoryModalDialog.classList.toggle(
        "frequency-memory-dialog",
        chapterId === 3
    );
    memoryDetail.classList.toggle(
        "frequency-memory-detail",
        chapterId === 3
    );
    memoryModal.classList.toggle(
        "chapter-five-memory-modal",
        chapterId === 5
    );
    memoryModalDialog.classList.toggle(
        "chapter-five-memory-dialog",
        chapterId === 5
    );
    memoryDetail.classList.toggle(
        "chapter-five-memory-detail",
        chapterId === 5
    );


    // Создаём подпись

    const label = document.createElement("span");

    label.className = "detail-label";

    label.textContent = memory.label;


    // Создаём заголовок

    const title = document.createElement("h3");

    title.id = "memoryModalTitle";

    title.textContent = memory.title;


    // Создаём текст

    const text = document.createElement("p");

    text.textContent = memory.text;


    // Создаём нижнюю часть карточки

    const footer = document.createElement("div");

    footer.className = "detail-footer";


    const footerText = document.createElement("span");

    footerText.textContent = memory.footer;


    const counter = document.createElement("span");

    counter.textContent =
        `${String(chapterId).padStart(2, "0")} / 05`;


    footer.append(
        footerText,
        counter
    );


    // Очищаем старое содержимое

    if (chapterId === 5) {
        memoryDetail.replaceChildren(createChapterFiveJourney());
    } else {
        memoryDetail.replaceChildren(
            label,
            title,
            text,
            footer
        );
    }


    // Добавляем загадку в первую главу

    if (chapterId === 1) {

        memoryDetail.appendChild(
            createFirstChallenge()
        );

    }
// Добавляем загадку во вторую главу

if (chapterId === 2) {

    memoryDetail.appendChild(
        createHiddenMessageChallenge()
    );

}
// Добавляем загадку в третью главу

if (chapterId === 3) {

    memoryDetail.appendChild(
        createFrequencyChallenge()
    );

}
// Добавляем загадку в четвёртую главу

if (chapterId === 4) {

    memoryDetail.appendChild(
        createChapterFourDance()
    );

}

    // Обновляем активный узел карты

    memoryNodes.forEach(node => {

        const nodeChapter =
            Number(node.dataset.chapter);

        node.classList.toggle(
            "active",
            nodeChapter === chapterId
        );

    });


    // Показываем отдельное окно

    openMemoryModal();


    console.log(
        "Открыто воспоминание:",
        chapterId
    );

}


/* ============================================
   12. ОБНОВЛЕНИЕ ПРОГРЕССА
============================================ */

function updateProgress() {

    const total = Object.keys(memories).length;

    const completed = unlockedChapters.size;

    const percentage =
        (completed / total) * 100;


    progressText.textContent =
        `${completed} / ${total}`;


    progressFill.style.width =
        `${percentage}%`;

}


/* ============================================
   13. ОБРАБОТКА КНОПОК КАРТЫ
============================================ */

memoryNodes.forEach(node => {

    node.addEventListener("click", () => {

        const chapterId =
            Number(node.dataset.chapter);

        if (unlockedChapters.has(chapterId)) {
            showMemory(chapterId);
        } else {
            openChapterLock(chapterId);
        }

    });

});


/* ============================================
   14. ЗАПУСК САЙТА
============================================ */

// Загружаем сохранённый прогресс

loadProgress();


// Восстанавливаем доступ к лаборатории из найденных флагов

syncLabAccessButton();
syncAlbumAccessButton();


// Обновляем доступность глав

syncChapterNodes();


// Обновляем счётчик

updateProgress();


// Открываем приветственный экран

const requestedScreen =
    new URLSearchParams(window.location.search).get("screen");

const initialScreen = requestedScreen === "map"
    ? "map"
    : "welcome";

showScreen(initialScreen);

if (
    initialScreen === "map" &&
    foundFlags.has(challenges.hiddenMessage.flag)
) {
    showLabUnlockNotice();
}


// Всплывающее окно при запуске закрыто

closeMemory();


console.log("Маленькая вселенная загружена ♡");
/* ============================================
   СОЗДАНИЕ ТРЕТЬЕЙ ЗАГАДКИ
============================================ */

function createFrequencyChallenge() {

    const challenge = document.createElement("div");
    challenge.className = "frequency-challenge";

    const archive = document.createElement("section");
    archive.className = "frequency-archive";

    const archiveLabel = document.createElement("span");
    archiveLabel.className = "frequency-archive-label";
    archiveLabel.textContent = "АРХИВ ВОСПОМИНАНИЙ · ЗАПИСЬ 003";

    const archiveTitle = document.createElement("h3");
    archiveTitle.textContent = "На одной частоте";

    const archiveSubtitle = document.createElement("p");
    archiveSubtitle.className = "frequency-archive-subtitle";
    archiveSubtitle.textContent = "Два сигнала. Одна история.";

    const intro = document.createElement("p");
    intro.className = "frequency-archive-intro";
    intro.textContent =
        "Когда-то два человека запустили один и тот же экран. Между ними были километры, но это не помешало им разделить одну историю.\n\nВ архиве сохранилась запись того вечера. Однако часть данных повреждена.\n\nПопробуем восстановить её?";

    const restoreButton = document.createElement("button");
    restoreButton.type = "button";
    restoreButton.className = "frequency-restore-button";
    restoreButton.textContent = "Восстановить запись";

    archive.append(
        archiveLabel,
        archiveTitle,
        archiveSubtitle,
        intro,
        restoreButton
    );

    const terminal = document.createElement("section");
    terminal.className = "frequency-terminal";
    terminal.hidden = true;

    const terminalTop = document.createElement("div");
    terminalTop.className = "frequency-terminal-top";

    const terminalTitle = document.createElement("span");
    terminalTitle.textContent = "MECHA MEMORY LINK · NODE 003";

    const terminalStatus = document.createElement("span");
    terminalStatus.className = "frequency-status";
    terminalStatus.textContent = "Сигнал нестабилен";

    const signalLine = document.createElement("div");
    signalLine.className = "frequency-signal-line";

    const signalLeft = document.createElement("span");
    signalLeft.className = "frequency-signal-point left";

    const signalRight = document.createElement("span");
    signalRight.className = "frequency-signal-point right";

    const signalParticleBlue = document.createElement("span");
    signalParticleBlue.className = "frequency-signal-particle blue";
    signalParticleBlue.setAttribute("aria-hidden", "true");

    const signalParticlePink = document.createElement("span");
    signalParticlePink.className = "frequency-signal-particle pink";
    signalParticlePink.setAttribute("aria-hidden", "true");

    signalLine.append(
        signalLeft,
        signalRight,
        signalParticleBlue,
        signalParticlePink
    );
    terminalTop.append(terminalTitle, signalLine, terminalStatus);

    const terminalLog = document.createElement("div");
    terminalLog.className = "frequency-terminal-log";

    const damagedLine = document.createElement("p");
    damagedLine.innerHTML =
        "<span>СООБЩЕНИЕ:</span> Обнаружена повреждённая запись.";

    const cipherLabel = document.createElement("p");
    cipherLabel.className = "frequency-cipher-label";
    cipherLabel.textContent = "ЗАШИФРОВАННЫЙ ФРАГМЕНТ";

    const cipher = document.createElement("div");
    cipher.className = "frequency-cipher";
    cipher.textContent = "FNZJIELYVNXC";

    const theory = document.createElement("div");
    theory.className = "frequency-theory";

    const theoryTitle = document.createElement("p");
    theoryTitle.className = "frequency-theory-title";
    theoryTitle.textContent = "СПРАВКА · ШИФР ВИЖЕНЕРА";

    const theoryText = document.createElement("p");
    theoryText.textContent =
        "Это шифр, в котором каждая буква зависит от соответствующей буквы ключа. Для расшифровки нужен ключ. Подсказка к ключу находится в истории этой главы.";

    theory.append(theoryTitle, theoryText);

    const hint = document.createElement("p");
    hint.className = "frequency-hint";
    hint.textContent =
        "Подсказка: Вспомни приложение, через которое два экрана однажды стали одним.";

    terminalLog.append(
        damagedLine,
        cipherLabel,
        cipher,
        theory,
        hint
    );

    const answerLabel = document.createElement("label");
    answerLabel.className = "frequency-answer-label";
    answerLabel.htmlFor = "frequencyAnswer";
    answerLabel.textContent = "Ключ расшифровки";

    const answerInput = document.createElement("input");
    answerInput.type = "text";
    answerInput.id = "frequencyAnswer";
    answerInput.className = "frequency-answer-input";
    answerInput.placeholder = "Введи ключ...";
    answerInput.autocomplete = "off";

    const answerButton = document.createElement("button");
    answerButton.type = "button";
    answerButton.className = "frequency-answer-button";
    answerButton.textContent = "Восстановить связь";

    const feedback = document.createElement("p");
    feedback.className = "frequency-feedback";
    feedback.setAttribute("aria-live", "polite");

    const result = document.createElement("div");
    result.className = "frequency-result";

    terminal.append(
        terminalTop,
        terminalLog,
        answerLabel,
        answerInput,
        answerButton,
        feedback,
        result
    );

    restoreButton.addEventListener("click", () => {
        restoreButton.disabled = true;
        archive.className = "frequency-archive frequency-boot";
        archive.replaceChildren();

        const bootTitle = document.createElement("p");
        bootTitle.className = "frequency-boot-title";
        bootTitle.textContent = "ИНИЦИАЛИЗАЦИЯ СИСТЕМЫ";

        const bootTrack = document.createElement("div");
        bootTrack.className = "frequency-boot-track";

        const bootFill = document.createElement("div");
        bootFill.className = "frequency-boot-fill";

        const bootStatus = document.createElement("p");
        bootStatus.className = "frequency-boot-status";

        bootTrack.appendChild(bootFill);
        archive.append(bootTitle, bootTrack, bootStatus);

        const statuses = [
            "Поиск сигнала…",
            "Обнаружен удалённый источник",
            "Анализ повреждённой записи…",
            "Фрагмент найден"
        ];

        statuses.forEach((statusText, index) => {
            window.setTimeout(() => {
                bootStatus.textContent = statusText;
                bootFill.style.width = `${(index + 1) * 25}%`;
            }, 600 * (index + 1));
        });

        window.setTimeout(() => {
            archive.classList.add("is-leaving");

            window.setTimeout(() => {
                archive.hidden = true;
                archive.classList.remove("is-leaving");
                terminal.hidden = false;
                terminal.classList.remove("is-entering");
                void terminal.offsetWidth;
                terminal.classList.add("is-entering");
            }, 420);
        }, 2800);
    });

    const showRestoredResult = () => {
        archive.hidden = true;
        terminal.hidden = false;
        terminal.classList.remove("is-restoring");
        terminal.classList.add("is-restored");

        terminalStatus.textContent = "Связь восстановлена";
        terminalStatus.className = "frequency-status restored";

        const successFeedback = document.createElement("p");
        successFeedback.className = "frequency-feedback success";
        successFeedback.textContent =
            "Связь восстановлена. Иногда расстояние — всего лишь помеха, которую можно преодолеть.";

        const successResult = document.createElement("div");
        successResult.className = "frequency-result is-restored";

        const flagCaption = document.createElement("p");
        flagCaption.className = "frequency-result-caption";
        flagCaption.textContent = "НОВАЯ НАХОДКА";

        const flagCode = document.createElement("div");
        flagCode.className = "frequency-result-code";
        flagCode.textContent = "LU{one_frequency}";

        const successFigure = document.createElement("figure");
        successFigure.className = "frequency-memory-photo";

        const memoryPhoto = document.createElement("img");
        memoryPhoto.src = "assets/images/%D0%BC%D0%B8%D0%BB%D1%8B%D0%B9%20%D0%B2%D0%BE%20%D1%84%D1%80%D0%B0%D0%BD%D0%BA%D1%81%D0%B5.png";
        memoryPhoto.alt = "Два сигнала тянутся друг к другу под звёздным небом";
        memoryPhoto.loading = "lazy";

        const photoCaption = document.createElement("figcaption");
        photoCaption.textContent =
            "Иногда, чтобы оказаться рядом, достаточно просто смотреть на одно и то же небо";

        successFigure.append(memoryPhoto, photoCaption);
        successResult.append(successFigure, flagCaption, flagCode);

        terminal.replaceChildren(
            terminalTop,
            successFeedback,
            successResult
        );
    };

    answerButton.addEventListener("click", () => {
        const normalizedKey = answerInput.value
            .trim()
            .toUpperCase()
            .replace(/[^A-Z]/g, "");

        if (normalizedKey !== "RAVE") {
            feedback.textContent =
                "Ключ не подходит. Вспомни приложение, которое объединяло два экрана.";
            feedback.className = "frequency-feedback error";
            return;
        }

        const decryptedText = decryptVigenere(
            "FNZJIELYVNXC",
            "RAVE"
        );

        answerButton.disabled = true;
        answerInput.disabled = true;
        terminal.classList.add("is-restoring");
        cipher.textContent = "";

        [...decryptedText].forEach((character, index) => {
            window.setTimeout(() => {
                cipher.textContent += character;
            }, 90 * (index + 1));
        });

        window.setTimeout(() => {
            const success = submitFlag(
                "oneFrequency",
                "LU{one_frequency}"
            );

            if (success) {
                terminal.classList.remove("is-restoring");

                const revealScene = document.createElement("div");
                revealScene.className = "frequency-reveal-scene";
                revealScene.setAttribute("aria-hidden", "true");

                const starField = document.createElement("div");
                starField.className = "frequency-reveal-stars";

                for (let starIndex = 0; starIndex < 34; starIndex += 1) {
                    const star = document.createElement("span");
                    star.className = "frequency-reveal-star";
                    star.style.setProperty("--star-x", `${Math.random() * 100}%`);
                    star.style.setProperty("--star-y", `${Math.random() * 100}%`);
                    star.style.setProperty("--star-size", `${1 + Math.random() * 2}px`);
                    star.style.setProperty("--star-duration", `${5 + Math.random() * 5.4}s`);
                    star.style.setProperty("--star-delay", `${Math.random() * 3.6}s`);
                    starField.appendChild(star);
                }

                const sceneImage = document.createElement("img");
                sceneImage.className = "frequency-reveal-image";
                sceneImage.src = "assets/images/%D0%BC%D0%B8%D0%BB%D1%8B%D0%B9%20%D0%B2%D0%BE%20%D1%84%D1%80%D0%B0%D0%BD%D0%BA%D1%81%D0%B5.png";
                sceneImage.alt = "Два сигнала тянутся друг к другу под звёздным небом";

                const sceneCaption = document.createElement("p");
                sceneCaption.className = "frequency-reveal-caption";
                sceneCaption.textContent =
                    "Иногда, чтобы оказаться рядом, достаточно просто смотреть на одно и то же небо";

                revealScene.append(starField, sceneImage, sceneCaption);
                document.body.appendChild(revealScene);

                window.setTimeout(() => {
                    revealScene.classList.add("is-lifting");
                }, 2600);

                window.setTimeout(() => {
                    showRestoredResult();
                    revealScene.classList.add("is-fading");
                    revealScene.addEventListener("animationend", event => {
                        if (event.target === revealScene) {
                            revealScene.remove();
                        }
                    }, { once: true });
                }, 6000);
            }
        }, 90 * decryptedText.length + 220);
    });

    answerInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            answerButton.click();
        }
    });

    if (foundFlags.has("LU{one_frequency}")) {
        archive.hidden = true;
        terminal.hidden = false;
        showRestoredResult();
    }

    challenge.append(archive, terminal);

    return challenge;

}

/* ============================================
   14. ЧЕТВЕРТАЯ ЗАГАДКА: ОДИН ТАНЕЦ
   ============================================ */

function createChapterFourDance() {
    const challenge = document.createElement("div");
    challenge.className = "challenge";

    const divider = document.createElement("div");
    divider.className = "challenge-divider";

    const label = document.createElement("span");
    label.className = "detail-label";
    label.textContent = "ОДИН ТАНЕЦ";

    const introScreen = document.createElement("div");
    introScreen.className = "chapter-four-intro";

    const introText = document.createElement("h3");
    introText.textContent = "Даже у двух разных движений может быть общий ритм";

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "map-button";
    nextButton.textContent = "Дальше";

    introScreen.append(introText, nextButton);

    const musicBoxScreen = document.createElement("div");
    musicBoxScreen.className = "chapter-four-music-box-screen";
    musicBoxScreen.hidden = true;

    const musicBoxCaption = document.createElement("p");
    musicBoxCaption.className = "music-box-caption";
    musicBoxCaption.textContent = "МУЗЫКАЛЬНАЯ ШКАТУЛКА";

    const musicBoxHint = document.createElement("p");
    musicBoxHint.className = "music-box-hint";
    musicBoxHint.setAttribute("aria-live", "polite");
    musicBoxHint.textContent = "Нажми на шкатулку, чтобы открыть её";

    const musicBoxStage = document.createElement("div");
    musicBoxStage.className = "music-box-stage";

    ["♪", "♫", "♩", "♪", "♫"].forEach((symbol, index) => {
        const note = document.createElement("span");
        note.className = `music-note music-note-${index + 1}`;
        note.setAttribute("aria-hidden", "true");
        note.textContent = symbol;
        musicBoxStage.appendChild(note);
    });

    const musicBox = document.createElement("button");
    musicBox.type = "button";
    musicBox.className = "music-box";
    musicBox.id = "chapterFourMusicBox";
    musicBox.setAttribute("aria-expanded", "false");
    musicBox.setAttribute("aria-label", "Открыть музыкальную шкатулку");

    const musicBoxGlow = document.createElement("span");
    musicBoxGlow.className = "music-box-glow";
    musicBoxGlow.setAttribute("aria-hidden", "true");

    const musicBoxLid = document.createElement("span");
    musicBoxLid.className = "music-box-lid";
    musicBoxLid.setAttribute("aria-hidden", "true");

    const musicBoxLidOrnament = document.createElement("span");
    musicBoxLidOrnament.className = "music-box-lid-ornament";
    musicBoxLidOrnament.textContent = "✿";
    musicBoxLid.appendChild(musicBoxLidOrnament);

    const musicBoxBody = document.createElement("span");
    musicBoxBody.className = "music-box-body";
    musicBoxBody.setAttribute("aria-hidden", "true");

    const musicBoxInterior = document.createElement("span");
    musicBoxInterior.className = "music-box-interior";

    const musicBoxRoller = document.createElement("span");
    musicBoxRoller.className = "music-box-roller";

    const musicBoxHeart = document.createElement("span");
    musicBoxHeart.className = "music-box-heart";
    musicBoxHeart.textContent = "♡";
    musicBoxInterior.append(musicBoxRoller, musicBoxHeart);

    const musicBoxFrontPanel = document.createElement("span");
    musicBoxFrontPanel.className = "music-box-front-panel";

    const musicBoxFrontOrnament = document.createElement("span");
    musicBoxFrontOrnament.className = "music-box-front-ornament";
    musicBoxFrontOrnament.textContent = "♡";
    musicBoxFrontPanel.appendChild(musicBoxFrontOrnament);

    const musicBoxKey = document.createElement("span");
    musicBoxKey.className = "music-box-key";

    const musicBoxFootLeft = document.createElement("span");
    musicBoxFootLeft.className = "music-box-foot music-box-foot-left";

    const musicBoxFootRight = document.createElement("span");
    musicBoxFootRight.className = "music-box-foot music-box-foot-right";

    musicBoxBody.append(
        musicBoxInterior,
        musicBoxFrontPanel,
        musicBoxKey,
        musicBoxFootLeft,
        musicBoxFootRight
    );

    musicBox.append(musicBoxGlow, musicBoxLid, musicBoxBody);
    musicBoxStage.appendChild(musicBox);

    const musicBoxActions = document.createElement("div");
    musicBoxActions.className = "music-box-actions";

    const musicPauseButton = document.createElement("button");
    musicPauseButton.type = "button";
    musicPauseButton.className = "music-box-toggle";
    musicPauseButton.textContent = "Пауза";
    musicPauseButton.disabled = true;
    musicPauseButton.setAttribute("aria-label", "Поставить музыку на паузу");

    const musicContinueButton = document.createElement("button");
    musicContinueButton.type = "button";
    musicContinueButton.className = "map-button music-box-continue";
    musicContinueButton.textContent = "Продолжить";

    musicBoxActions.append(musicPauseButton, musicContinueButton);

    const melodyAudio = document.createElement("audio");
    melodyAudio.className = "chapter-four-audio";
    melodyAudio.src = "assets/audio/песня к вальсу.mp3";
    melodyAudio.loop = true;
    melodyAudio.preload = "metadata";
    melodyAudio.setAttribute("playsinline", "");

    musicBoxScreen.append(
        musicBoxCaption,
        musicBoxHint,
        musicBoxStage,
        musicBoxActions,
        melodyAudio
    );

    const riddleScreen = document.createElement("div");
    riddleScreen.className = "chapter-four-riddle";
    riddleScreen.hidden = true;

    const description = document.createElement("p");
    description.className = "challenge-description";
    description.textContent = "Воспоминание о выпускном сохранилось не полностью. Известно лишь, что это парный танец, для которого характерен музыкальный размер 3/4. Найди название этого танца в интернете и верни его архиву";

    const hint = document.createElement("p");
    hint.className = "challenge-hint";
    hint.textContent = "Попробуй поискать, какие бальные танцы исполняются в размере 3/4";

    const answerLabel = document.createElement("label");
    answerLabel.htmlFor = "danceAnswer";
    answerLabel.textContent = "Название танца:";

    const answerInput = document.createElement("input");
    answerInput.type = "text";
    answerInput.id = "danceAnswer";
    answerInput.className = "challenge-answer-input";
    answerInput.placeholder = "Введи название танца";
    answerInput.autocomplete = "off";

    const answerButton = document.createElement("button");
    answerButton.type = "button";
    answerButton.className = "map-button";
    answerButton.textContent = "Проверить";

    const feedback = document.createElement("p");
    feedback.className = "challenge-feedback";
    feedback.setAttribute("aria-live", "polite");

    riddleScreen.append(
        description,
        hint,
        answerLabel,
        answerInput,
        answerButton,
        feedback
    );

    const resultScreen = document.createElement("div");
    resultScreen.className = "challenge-result flag-success";
    resultScreen.hidden = true;

    const resultTitle = document.createElement("p");
    resultTitle.className = "flag-success-title";
    resultTitle.textContent = "Танец найден! ♡";

    const resultText = document.createElement("p");
    resultText.textContent = "Иногда не нужны фотографии, чтобы помнить момент. Достаточно знать, что он был";

    const flagCaption = document.createElement("p");
    flagCaption.className = "flag-caption";
    flagCaption.textContent = "ТВОЯ НАХОДКА";

    const flagCode = document.createElement("div");
    flagCode.className = "flag-code";
    flagCode.textContent = "LU{our_dance}";

    const flagUnlocked = document.createElement("p");
    flagUnlocked.className = "flag-unlocked";
    flagUnlocked.textContent = "Флаг сохранён в «Моих находках».";

    resultScreen.append(
        resultTitle,
        resultText,
        flagCaption,
        flagCode,
        flagUnlocked
    );

    const showResult = () => {
        introScreen.hidden = true;
        musicBoxScreen.hidden = true;
        riddleScreen.hidden = true;
        resultScreen.hidden = false;
        melodyAudio.pause();
    };

    let musicBoxOpened = false;

    const updateMusicBoxUi = () => {
        const isPlaying = musicBoxOpened && !melodyAudio.paused;

        musicBoxStage.classList.toggle("is-playing", isPlaying);
        musicBoxStage.classList.toggle("is-paused", musicBoxOpened && !isPlaying);

        musicPauseButton.textContent = isPlaying
            ? "Пауза"
            : "Возобновить музыку";
        musicPauseButton.setAttribute(
            "aria-label",
            isPlaying
                ? "Поставить музыку на паузу"
                : "Возобновить музыку"
        );

        if (isPlaying) {
            musicBoxHint.textContent =
                "Мелодия играет — можно слушать или продолжить путь";
        } else if (musicBoxOpened) {
            musicBoxHint.textContent =
                "Музыка на паузе — нажми, чтобы возобновить";
        }
    };

    const showMusicPlaybackError = () => {
        musicBoxStage.classList.remove("is-playing");
        musicBoxStage.classList.add("is-paused");
        musicPauseButton.textContent = "Возобновить музыку";
        musicPauseButton.setAttribute("aria-label", "Возобновить музыку");
        musicBoxHint.textContent =
            "Не удалось запустить мелодию. Попробуй ещё раз.";
    };

    const playMelody = () => {
        const playPromise = melodyAudio.play();

        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(error => {
                console.error(
                    "Не удалось воспроизвести мелодию шкатулки:",
                    error
                );
                showMusicPlaybackError();
            });
        }
    };

    melodyAudio.addEventListener("play", updateMusicBoxUi);
    melodyAudio.addEventListener("pause", updateMusicBoxUi);
    melodyAudio.addEventListener("error", showMusicPlaybackError);

    musicBox.addEventListener("click", () => {
        if (musicBoxOpened) {
            return;
        }

        musicBoxOpened = true;
        musicBox.classList.add("is-open");
        musicBoxStage.classList.add("is-open");
        musicBox.setAttribute("aria-expanded", "true");
        musicBox.setAttribute("aria-label", "Музыкальная шкатулка открыта");
        musicPauseButton.disabled = false;

        playMelody();
    });

    musicPauseButton.addEventListener("click", () => {
        if (!musicBoxOpened) {
            return;
        }

        if (melodyAudio.paused) {
            playMelody();
        } else {
            melodyAudio.pause();
            updateMusicBoxUi();
        }
    });

    musicContinueButton.addEventListener("click", () => {
        melodyAudio.pause();
        musicBoxScreen.hidden = true;
        riddleScreen.hidden = false;
        answerInput.focus();
    });

    nextButton.addEventListener("click", () => {
        introScreen.hidden = true;
        musicBoxScreen.hidden = false;
    });

    answerButton.addEventListener("click", () => {
        const normalizedAnswer = answerInput.value
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "");

        if (normalizedAnswer !== "вальс") {
            feedback.textContent = "Попробуй ещё раз. Подсказка: какой танец исполняется в размере 3/4?";
            feedback.className = "challenge-feedback error";
            return;
        }

        const success = submitFlag("ourDance", "LU{our_dance}");

        if (success) {
            showResult();
        }
    });

    answerInput.addEventListener("input", () => {
        feedback.textContent = "";
        feedback.className = "challenge-feedback";
    });

    answerInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            answerButton.click();
        }
    });

    if (foundFlags.has(challenges.ourDance.flag)) {
        showResult();
    }

    challenge.append(
        divider,
        label,
        introScreen,
        musicBoxScreen,
        riddleScreen,
        resultScreen
    );

    return challenge;
}

function decryptVigenere(cipherText, key) {

    const normalizedKey = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (!normalizedKey) {
        return "";
    }

    let keyIndex = 0;
    let result = "";

    for (const character of cipherText.toUpperCase()) {
        const charCode = character.charCodeAt(0);

        if (charCode >= 65 && charCode <= 90) {
            const shift = normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - 65;
            result += String.fromCharCode(
                ((charCode - 65 - shift + 26) % 26) + 65
            );
            keyIndex += 1;
        } else {
            result += character;
        }
    }

    return result;

}

function showAlbumInterface() {
    albumLock.hidden = true;
    albumInterface.hidden = false;
    albumInterface.classList.remove("is-entering");
    void albumInterface.offsetWidth;
    albumInterface.classList.add("is-entering");
}


function openAlbumModal() {

    let alreadyUnlocked = false;

    try {
        alreadyUnlocked =
            localStorage.getItem(ALBUM_ACCESS_KEY) === "true";
    } catch (error) {
        console.error("Не удалось проверить доступ к альбому:", error);
    }

    if (alreadyUnlocked) {
        showAlbumInterface();
    } else {
        albumLock.hidden = false;
        albumInterface.hidden = true;
        albumUnlockError.textContent = "";
    }

    albumModal.hidden = false;
    document.body.classList.add("modal-open");

}


function closeAlbum() {
    albumModal.hidden = true;
    document.body.classList.remove("modal-open");
}


albumAccessButton.addEventListener("click", () => {

    if (!foundFlags.has(challenges.oneFrequency.flag)) {
        syncAlbumAccessButton();
        return;
    }

    openAlbumModal();

});


albumUnlockForm.addEventListener("submit", event => {
    event.preventDefault();

    const enteredFlag = albumFlagInput.value.trim();
    let flagWasFound = false;

    try {
        const savedProgress = localStorage.getItem(STORAGE_KEY);
        const progress = savedProgress
            ? JSON.parse(savedProgress)
            : null;

        flagWasFound = Array.isArray(progress?.foundFlags) &&
            progress.foundFlags.includes("LU{one_frequency}");
    } catch (error) {
        console.error("Не удалось проверить прогресс альбома:", error);
    }

    if (
        enteredFlag !== "LU{one_frequency}" ||
        !flagWasFound
    ) {
        albumUnlockError.textContent =
            "Флаг неверный или ещё не найден в третьей главе.";
        return;
    }

    try {
        const wasAlreadyUnlocked =
            localStorage.getItem(ALBUM_ACCESS_KEY) === "true";

        localStorage.setItem(ALBUM_ACCESS_KEY, "true");
        showAlbumInterface();

        if (!wasAlreadyUnlocked) {
            window.SoundEffects?.play("notification");
        }
    } catch (error) {
        albumUnlockError.textContent =
            "Не удалось сохранить доступ к альбому.";
        console.error("Не удалось сохранить доступ к альбому:", error);
    }

});


closeAlbumModal.addEventListener("click", closeAlbum);
albumBackdrop.addEventListener("click", closeAlbum);


/* ============================================
   15. ФИНАЛЬНАЯ ГЛАВА: ЗА ПРЕДЕЛАМИ АРХИВА
   ============================================ */

function createChapterFiveJourney() {
    const journey = document.createElement("section");
    journey.className = "chapter-five";
    journey.setAttribute("aria-labelledby", "memoryModalTitle");

    journey.innerHTML = `
        <div class="ch5-starfield" aria-hidden="true"></div>
        <div class="ch5-aurora" aria-hidden="true"></div>

        <header class="ch5-header">
            <p class="ch5-kicker">ГЛАВА 05 · ФИНАЛ</p>
            <h2 class="ch5-title" id="memoryModalTitle">За пределами архива</h2>
            <p class="ch5-subtitle">История не заканчивается последней страницей</p>
        </header>

        <div class="ch5-scenes">
            <section class="ch5-scene ch5-scene-constellation" data-ch5-scene="constellation">
                <p class="ch5-scene-label">СОЗВЕЗДИЕ НАШЕЙ ИСТОРИИ</p>
                <p class="ch5-scene-text">Когда-то всё это было просто отдельными моментами. Теперь они стали частью одной истории.</p>

                <div class="ch5-constellation">
                    <svg class="ch5-constellation-svg" viewBox="0 0 600 340" preserveAspectRatio="none" aria-hidden="true">
                        <line x1="70" y1="240" x2="175" y2="125" pathLength="1"></line>
                        <line x1="175" y1="125" x2="300" y2="205" pathLength="1"></line>
                        <line x1="300" y1="205" x2="420" y2="100" pathLength="1"></line>
                        <line x1="420" y1="100" x2="535" y2="180" pathLength="1"></line>
                    </svg>

                    <button type="button" class="ch5-star-point ch5-star-point-1" data-constellation-point="0" style="--point-x: 11.667%; --point-y: 70.588%;" aria-expanded="false" aria-label="Открыть подпись: Начало">
                        <span class="ch5-star-glow" aria-hidden="true"></span>
                        <span class="ch5-star-core" aria-hidden="true"></span>
                        <span class="ch5-star-number" aria-hidden="true">01</span>
                    </button>
                    <button type="button" class="ch5-star-point ch5-star-point-2" data-constellation-point="1" style="--point-x: 29.167%; --point-y: 36.765%;" aria-expanded="false" aria-label="Открыть подпись: Между строк">
                        <span class="ch5-star-glow" aria-hidden="true"></span>
                        <span class="ch5-star-core" aria-hidden="true"></span>
                        <span class="ch5-star-number" aria-hidden="true">02</span>
                    </button>
                    <button type="button" class="ch5-star-point ch5-star-point-3" data-constellation-point="2" style="--point-x: 50%; --point-y: 60.294%;" aria-expanded="false" aria-label="Открыть подпись: На одной частоте">
                        <span class="ch5-star-glow" aria-hidden="true"></span>
                        <span class="ch5-star-core" aria-hidden="true"></span>
                        <span class="ch5-star-number" aria-hidden="true">03</span>
                    </button>
                    <button type="button" class="ch5-star-point ch5-star-point-4" data-constellation-point="3" style="--point-x: 70%; --point-y: 29.412%;" aria-expanded="false" aria-label="Открыть подпись: Один танец">
                        <span class="ch5-star-glow" aria-hidden="true"></span>
                        <span class="ch5-star-core" aria-hidden="true"></span>
                        <span class="ch5-star-number" aria-hidden="true">04</span>
                    </button>
                    <button type="button" class="ch5-star-point ch5-star-point-5" data-constellation-point="4" style="--point-x: 89.167%; --point-y: 52.941%;" aria-expanded="false" aria-label="Открыть подпись: За пределами архива">
                        <span class="ch5-star-glow" aria-hidden="true"></span>
                        <span class="ch5-star-core" aria-hidden="true"></span>
                        <span class="ch5-star-number" aria-hidden="true">05</span>
                    </button>
                </div>

                <div class="ch5-caption ch5-constellation-caption" aria-live="polite">
                    <p class="ch5-caption-placeholder">Нажми на любую звезду созвездия</p>
                </div>

                <button type="button" class="ch5-button" data-ch5-next="moments">Дальше</button>
            </section>

            <section class="ch5-scene ch5-scene-moments" data-ch5-scene="moments" hidden>
                <p class="ch5-scene-label">МАЛЕНЬКИЕ МОМЕНТЫ</p>

                <div class="ch5-memory-grid">
                    <button type="button" class="ch5-memory-card" aria-expanded="false">
                        <span class="ch5-card-art ch5-card-art-symbol" aria-hidden="true"><span>✿</span></span>
                        <span class="ch5-card-body">
                            <span class="ch5-card-title">Булочка с маком</span>
                            <span class="ch5-card-caption"><span class="ch5-card-caption-inner">искренняя радость от маленькой находки.</span></span>
                        </span>
                    </button>

                    <button type="button" class="ch5-memory-card" aria-expanded="false">
                        <span class="ch5-card-art"><img src="assets/images/glina.png" alt="Глиняные изделия с мастер-класса" loading="lazy"></span>
                        <span class="ch5-card-body">
                            <span class="ch5-card-title">Гончарная мастерская</span>
                            <span class="ch5-card-caption"><span class="ch5-card-caption-inner">момент, который остался с нами не только в памяти.</span></span>
                        </span>
                    </button>

                    <button type="button" class="ch5-memory-card" aria-expanded="false">
                        <span class="ch5-card-art"><img src="assets/images/милый во франксе.png" alt="Два сигнала тянутся друг к другу под звёздным небом" loading="lazy"></span>
                        <span class="ch5-card-body">
                            <span class="ch5-card-title">Одна частота</span>
                            <span class="ch5-card-caption"><span class="ch5-card-caption-inner">когда расстояние не помешало разделить одну историю.</span></span>
                        </span>
                    </button>

                    <button type="button" class="ch5-memory-card" aria-expanded="false">
                        <span class="ch5-card-art ch5-card-art-symbol" aria-hidden="true"><span>♪</span></span>
                        <span class="ch5-card-body">
                            <span class="ch5-card-title">Один танец</span>
                            <span class="ch5-card-caption"><span class="ch5-card-caption-inner">несколько минут, которые хочется сохранить.</span></span>
                        </span>
                    </button>
                </div>

                <p class="ch5-small-hint">Нажми на карточку, чтобы раскрыть воспоминание</p>
                <button type="button" class="ch5-button" data-ch5-next="future">Дальше</button>
            </section>

            <section class="ch5-scene ch5-scene-future" data-ch5-scene="future" hidden>
                <div class="ch5-dissolve-layer" aria-hidden="true">
                    <span class="ch5-dissolve-card ch5-dissolve-card-1"></span>
                    <span class="ch5-dissolve-card ch5-dissolve-card-2"></span>
                    <span class="ch5-dissolve-card ch5-dissolve-card-3"></span>
                    <span class="ch5-dissolve-card ch5-dissolve-card-4"></span>
                </div>

                <div class="ch5-future-orbit" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <p class="ch5-scene-label">БУДУЩЕЕ</p>
                <div class="ch5-future-copy">
                    <p class="ch5-scene-text ch5-future-line">Здесь собраны моменты, которые уже стали частью нашей истории. Но мне гораздо интереснее всё то, чего мы ещё не успели пережить.</p>
                    <p class="ch5-scene-text ch5-future-line">Впереди целый мир, который ещё предстоит узнать.</p>
                </div>
                <button type="button" class="ch5-button" data-ch5-next="map">К карте будущего</button>
            </section>

            <section class="ch5-scene ch5-scene-map" data-ch5-scene="map" hidden>
                <p class="ch5-scene-label">КАРТА БУДУЩИХ ПУТЕШЕСТВИЙ</p>
                <p class="ch5-scene-note">Это карта не реальных маршрутов, а будущих возможностей. Сейчас мы на расстоянии, поэтому здесь нет дат и обещаний — только мечты, которым ещё предстоит случиться.</p>

                <div class="ch5-dream-map">
                    <svg class="ch5-dream-svg" viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M 90 240 C 130 175, 160 135, 205 110 C 255 140, 290 210, 335 245 C 380 205, 420 135, 460 105 C 480 135, 495 180, 500 220" pathLength="1"></path>
                    </svg>

                    <button type="button" class="ch5-map-node ch5-map-node-1" data-map-point="0" style="--node-x: 15%; --node-y: 66.667%;" aria-expanded="false">
                        <span class="ch5-map-star" aria-hidden="true"></span>
                        <span class="ch5-map-label">Новые страны</span>
                    </button>
                    <button type="button" class="ch5-map-node ch5-map-node-2" data-map-point="1" style="--node-x: 34.167%; --node-y: 30.556%;" aria-expanded="false">
                        <span class="ch5-map-star" aria-hidden="true"></span>
                        <span class="ch5-map-label">Новые языки</span>
                    </button>
                    <button type="button" class="ch5-map-node ch5-map-node-3" data-map-point="2" style="--node-x: 55.833%; --node-y: 68.056%;" aria-expanded="false">
                        <span class="ch5-map-star" aria-hidden="true"></span>
                        <span class="ch5-map-label">Новые вкусы</span>
                    </button>
                    <button type="button" class="ch5-map-node ch5-map-node-4" data-map-point="3" style="--node-x: 76.667%; --node-y: 29.167%;" aria-expanded="false">
                        <span class="ch5-map-star" aria-hidden="true"></span>
                        <span class="ch5-map-label">Новые традиции</span>
                    </button>
                    <button type="button" class="ch5-map-node ch5-map-node-5" data-map-point="4" style="--node-x: 83.333%; --node-y: 61.111%;" aria-expanded="false">
                        <span class="ch5-map-star" aria-hidden="true"></span>
                        <span class="ch5-map-label">Общий маршрут</span>
                    </button>
                </div>

                <div class="ch5-caption ch5-map-caption" aria-live="polite">
                    <p class="ch5-caption-placeholder">Нажми на каждую точку, чтобы открыть её смысл</p>
                </div>
                <p class="ch5-map-progress" aria-live="polite">Открыто 0 из 5</p>

                <button type="button" class="ch5-last-star-trigger" hidden aria-label="Зажечь последнюю звезду">
                    <span class="ch5-unlit-star" aria-hidden="true"></span>
                    <span class="ch5-last-star-copy">
                        <strong>Последняя звезда</strong>
                        <small>Нажми, чтобы зажечь её</small>
                    </span>
                </button>
            </section>

            <section class="ch5-scene ch5-scene-last" data-ch5-scene="last" hidden>
                <p class="ch5-scene-label">ПОСЛЕДНЯЯ ЗВЕЗДА</p>

                <div class="ch5-last-stage">
                    <svg class="ch5-last-constellation" viewBox="0 0 600 380" preserveAspectRatio="none" aria-hidden="true"></svg>
                    <div class="ch5-last-starfield" aria-hidden="true"></div>
                    <div class="ch5-final-star" aria-hidden="true"><span></span></div>
                    <p class="ch5-last-status">Звезда постепенно загорается…</p>
                </div>

                <div class="ch5-final-message" hidden>
                    <p>Оля. Я знаю, как много в мире мест, языков и культур, которые тебе хочется открыть.</p>
                    <p>И мне хочется однажды увидеть всё это вместе с тобой.</p>
                    <p>Я готов изучать культуры разных стран, узнавать их историю, учить новые слова и открывать незнакомые места — не ради того, чтобы просто поставить ещё одну отметку на карте, а ради путешествия, которое мы сможем разделить.</p>
                    <p>Впереди ещё столько обычных, странных, смешных и прекрасных моментов, которые мы пока даже не можем представить.</p>
                    <p>И мне хочется однажды обнаружить их здесь — одну звезду за другой.</p>
                    <button type="button" class="ch5-button ch5-to-final">К финалу</button>
                </div>
            </section>

            <section class="ch5-scene ch5-scene-final" data-ch5-scene="final" hidden>
                <div class="ch5-final-halo" aria-hidden="true"></div>
                <p class="ch5-final-kicker">ФИНАЛЬНАЯ СТРАНИЦА</p>
                <h3 class="ch5-final-title">Маленькая вселенная</h3>
                <p class="ch5-final-continued">Продолжение следует…</p>
                <p class="ch5-final-phrase">Эта история ещё пишется</p>
            </section>
        </div>
    `;

    const starfield = journey.querySelector(".ch5-starfield");

    for (let index = 0; index < 48; index += 1) {
        const star = document.createElement("span");
        star.className = "ch5-star";
        star.style.setProperty("--star-x", `${(index * 37 + 11) % 100}%`);
        star.style.setProperty("--star-y", `${(index * 53 + 7) % 100}%`);
        star.style.setProperty("--star-size", `${1 + (index % 4) * 0.7}px`);
        star.style.setProperty("--star-delay", `${(index % 9) * 0.45}s`);
        star.style.setProperty("--star-duration", `${4 + (index % 5) * 0.8}s`);
        starfield.appendChild(star);
    }

    const lastStarfield = journey.querySelector(".ch5-last-starfield");
    const starColors = ["var(--amber)", "var(--pink)", "var(--blue)", "var(--white)"];

    for (let index = 0; index < 24; index += 1) {
        const angle = (Math.PI * 2 * index) / 24 + (index % 3) * 0.13;
        const radius = 18 + (index % 5) * 7;
        const star = document.createElement("span");
        star.className = "ch5-new-star";
        star.style.setProperty("--star-x", `${50 + Math.cos(angle) * radius * 0.95}%`);
        star.style.setProperty("--star-y", `${50 + Math.sin(angle) * radius * 0.62}%`);
        star.style.setProperty("--star-size", `${1.6 + (index % 4) * 0.7}px`);
        star.style.setProperty("--star-delay", `${0.55 + index * 0.075}s`);
        star.style.setProperty("--star-color", starColors[index % starColors.length]);
        lastStarfield.appendChild(star);
    }

    const lastConstellation = journey.querySelector(".ch5-last-constellation");
    const svgNamespace = "http://www.w3.org/2000/svg";
    const lastLineEndpoints = [
        [300, 35], [425, 72], [520, 155], [548, 255],
        [470, 335], [350, 352], [210, 330], [105, 270],
        [62, 175], [122, 85], [205, 50]
    ];

    lastLineEndpoints.forEach(([x, y], index) => {
        const line = document.createElementNS(svgNamespace, "line");
        line.setAttribute("x1", "300");
        line.setAttribute("y1", "190");
        line.setAttribute("x2", String(x));
        line.setAttribute("y2", String(y));
        line.setAttribute("pathLength", "1");
        line.style.setProperty("--line-delay", `${0.65 + index * 0.085}s`);
        lastConstellation.appendChild(line);
    });

    const constellationData = [
        { title: "Начало", text: "15 сентября" },
        { title: "Между строк", text: "глина и маленькое послание" },
        { title: "На одной частоте", text: "два экрана и одна история" },
        { title: "Один танец", text: "музыка, выпускной и шкатулка" },
        { title: "За пределами архива", text: "то, что ещё впереди" }
    ];

    const futureMapData = [
        {
            title: "Новые страны",
            text: "Места, которые однажды захочется увидеть."
        },
        {
            title: "Новые языки",
            text: "Слова, которые однажды помогут понимать другие культуры."
        },
        {
            title: "Новые вкусы",
            text: "Незнакомые блюда и необычные сочетания, которые пока только предстоит попробовать."
        },
        {
            title: "Новые традиции",
            text: "Обычаи и истории разных народов, которые хочется узнавать бережно и с интересом."
        },
        {
            title: "Общий маршрут",
            text: "Путешествие, которое однажды можно будет разделить. Сейчас это только мечта — без дат и обещаний."
        }
    ];

    const scenes = {};

    journey.querySelectorAll("[data-ch5-scene]").forEach(scene => {
        scenes[scene.dataset.ch5Scene] = scene;
    });

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery.matches;
    let currentScene = scenes.constellation;
    let isChangingScene = false;
    const sceneSwitchDelay = () => (prefersReducedMotion ? 0 : 380);

    const showCaption = (container, title, text) => {
        const titleElement = document.createElement("p");
        titleElement.className = "ch5-caption-title";
        titleElement.textContent = title;

        const textElement = document.createElement("p");
        textElement.className = "ch5-caption-text";
        textElement.textContent = text;

        container.replaceChildren(titleElement, textElement);
        container.classList.remove("is-updating");
        void container.offsetWidth;
        container.classList.add("is-updating");
    };

    const goToScene = (sceneName, onShown) => {
        if (isChangingScene) {
            return;
        }

        const nextScene = scenes[sceneName];

        if (!nextScene || nextScene === currentScene) {
            return;
        }

        isChangingScene = true;
        const previousScene = currentScene;
        previousScene.classList.add("is-leaving");

        const finishTransition = () => {
            previousScene.hidden = true;
            previousScene.classList.remove("is-leaving");

            nextScene.hidden = false;
            nextScene.classList.remove("is-entering");
            void nextScene.offsetWidth;
            nextScene.classList.add("is-entering");

            currentScene = nextScene;
            isChangingScene = false;

            if (["future", "map", "last", "final"].includes(sceneName)) {
                journey.classList.add("is-expanded");
            }

            if (sceneName === "final") {
                journey.classList.add("is-final");
            }

            memoryModalDialog.scrollTop = 0;
            memoryDetail.scrollTop = 0;
            journey.scrollTop = 0;

            if (typeof onShown === "function") {
                onShown();
            }
        };

        if (prefersReducedMotion) {
            finishTransition();
        } else {
            window.setTimeout(finishTransition, sceneSwitchDelay());
        }
    };

    const constellationPoints = journey.querySelectorAll("[data-constellation-point]");
    const constellationCaption = journey.querySelector(".ch5-constellation-caption");

    constellationPoints.forEach((point, index) => {
        point.addEventListener("click", () => {
            constellationPoints.forEach(item => {
                item.classList.remove("is-active");
                item.setAttribute("aria-expanded", "false");
            });

            point.classList.add("is-active");
            point.setAttribute("aria-expanded", "true");

            showCaption(
                constellationCaption,
                constellationData[index].title,
                constellationData[index].text
            );
        });
    });

    const memoryCards = journey.querySelectorAll(".ch5-memory-card");

    memoryCards.forEach(card => {
        card.addEventListener("click", () => {
            const isOpen = card.classList.toggle("is-open");
            card.setAttribute("aria-expanded", String(isOpen));
        });
    });

    const mapPoints = journey.querySelectorAll("[data-map-point]");
    const mapCaption = journey.querySelector(".ch5-map-caption");
    const mapProgress = journey.querySelector(".ch5-map-progress");
    const lastStarTrigger = journey.querySelector(".ch5-last-star-trigger");
    const visitedMapPoints = new Set();

    mapPoints.forEach((point, index) => {
        point.addEventListener("click", () => {
            mapPoints.forEach(item => {
                item.classList.remove("is-active");
                item.setAttribute("aria-expanded", "false");
            });

            point.classList.add("is-active");
            point.setAttribute("aria-expanded", "true");

            showCaption(
                mapCaption,
                futureMapData[index].title,
                futureMapData[index].text
            );

            visitedMapPoints.add(index);
            mapProgress.textContent = `Открыто ${visitedMapPoints.size} из 5`;

            if (visitedMapPoints.size === mapPoints.length) {
                mapProgress.textContent =
                    "Все точки карты открыты. Появилась последняя звезда.";
                lastStarTrigger.hidden = false;
                lastStarTrigger.classList.remove("is-appearing");
                void lastStarTrigger.offsetWidth;
                lastStarTrigger.classList.add("is-appearing");

                window.setTimeout(() => {
                    const triggerRect =
                        lastStarTrigger.getBoundingClientRect();
                    const containerRect =
                        memoryDetail.getBoundingClientRect();
                    const overflow =
                        triggerRect.bottom - containerRect.bottom + 18;

                    if (overflow > 0) {
                        memoryDetail.scrollTo({
                            top: memoryDetail.scrollTop + overflow,
                            behavior: prefersReducedMotion
                                ? "auto"
                                : "smooth"
                        });
                    }
                }, prefersReducedMotion ? 0 : 260);
            }
        });
    });

    const nextButtons = journey.querySelectorAll("[data-ch5-next]");

    nextButtons.forEach(button => {
        button.addEventListener("click", () => {
            goToScene(button.dataset.ch5Next);
        });
    });

    const lastScene = scenes.last;
    const lastStage = journey.querySelector(".ch5-last-stage");
    const finalMessage = journey.querySelector(".ch5-final-message");
    const toFinalButton = journey.querySelector(".ch5-to-final");
    let finalStarStarted = false;

    lastStarTrigger.addEventListener("click", () => {
        if (finalStarStarted) {
            return;
        }

        finalStarStarted = true;

        goToScene("last", () => {
            const litDelay = prefersReducedMotion ? 0 : 180;

            window.setTimeout(() => {
                lastStage.classList.add("is-lit");
            }, litDelay);

            const messageDelay = prefersReducedMotion ? 250 : 3100;

            window.setTimeout(() => {
                finalMessage.hidden = false;
                lastScene.classList.add("is-message-visible");
                finalMessage.classList.remove("is-visible");
                void finalMessage.offsetWidth;
                finalMessage.classList.add("is-visible");
            }, messageDelay);
        });
    });

    toFinalButton.addEventListener("click", () => {
        goToScene("final");
    });

    memoryDetail.scrollTop = 0;
    journey.scrollTop = 0;

    return journey;
}
