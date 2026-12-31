
// ===================================
// MUSIK LATAR KUIS ANATOMIA
// ===================================

const backgroundMusic = new Audio("audio/Quiz Soundtrack.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;

function startBackgroundMusic() {
    backgroundMusic.play().catch(error => {
        console.log("Musik tidak dapat diputar:", error);
    });
}

function stopBackgroundMusic() {
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
}

// ===================================
// DATA KUIS ANATOMIA
// 5 LEVEL x 5 SOAL = 25 SOAL
// ===================================

const quizLevels = [
    {
        title: "Pengenalan Sistem Pencernaan",
        questions: [
            {
                question: "Apa fungsi utama sistem pencernaan manusia?",
                options: [
                    "Mengatur pernapasan",
                    "Mengolah makanan menjadi zat yang dapat diserap tubuh",
                    "Memompa darah",
                    "Mengatur gerakan tubuh"
                ],
                answer: 1,
                explanation: "Sistem pencernaan mengolah makanan menjadi zat gizi yang dapat diserap dan digunakan tubuh."
            },
            {
                question: "Proses masuknya makanan ke dalam tubuh disebut ...",
                options: ["Absorpsi", "Ingesti", "Egesti", "Respirasi"],
                answer: 1,
                explanation: "Ingesti adalah proses memasukkan makanan ke dalam tubuh melalui mulut."
            },
            {
                question: "Pencernaan mekanik merupakan proses ...",
                options: [
                    "Mengubah makanan secara fisik",
                    "Mengubah makanan dengan enzim",
                    "Menyerap sari makanan",
                    "Mengeluarkan sisa makanan"
                ],
                answer: 0,
                explanation: "Pencernaan mekanik mengubah ukuran makanan secara fisik, misalnya melalui pengunyahan."
            },
            {
                question: "Pencernaan kimiawi dibantu oleh ...",
                options: ["Tulang", "Otot", "Enzim", "Rambut"],
                answer: 2,
                explanation: "Enzim membantu memecah makanan menjadi molekul yang lebih sederhana."
            },
            {
                question: "Penyerapan sebagian besar zat gizi terjadi di ...",
                options: ["Mulut", "Lambung", "Usus halus", "Kerongkongan"],
                answer: 2,
                explanation: "Usus halus memiliki permukaan luas untuk menyerap zat gizi dari makanan."
            }
        ]
    },

    {
        title: "Organ-Organ Pencernaan",
        questions: [
            {
                question: "Urutan saluran pencernaan yang benar adalah ...",
                options: [
                    "Mulut–lambung–kerongkongan–usus",
                    "Mulut–kerongkongan–lambung–usus halus–usus besar",
                    "Lambung–mulut–usus besar–usus halus",
                    "Mulut–usus besar–lambung–anus"
                ],
                answer: 1,
                explanation: "Makanan melewati mulut, kerongkongan, lambung, usus halus, usus besar, rektum, lalu anus."
            },
            {
                question: "Organ yang menghasilkan cairan empedu adalah ...",
                options: ["Pankreas", "Lambung", "Hati", "Usus besar"],
                answer: 2,
                explanation: "Hati menghasilkan cairan empedu yang membantu proses pencernaan lemak."
            },
            {
                question: "Organ yang menyimpan cairan empedu adalah ...",
                options: ["Kantung empedu", "Kerongkongan", "Rektum", "Lambung"],
                answer: 0,
                explanation: "Kantung empedu menyimpan dan memekatkan cairan empedu."
            },
            {
                question: "Organ yang menghasilkan berbagai enzim pencernaan adalah ...",
                options: ["Jantung", "Pankreas", "Paru-paru", "Ginjal"],
                answer: 1,
                explanation: "Pankreas menghasilkan enzim yang membantu mencerna karbohidrat, protein, dan lemak."
            },
            {
                question: "Organ terakhir pada saluran pencernaan adalah ...",
                options: ["Usus halus", "Lambung", "Rektum", "Anus"],
                answer: 3,
                explanation: "Anus merupakan tempat keluarnya sisa pencernaan dari tubuh."
            }
        ]
    },

    {
        title: "Mulut, Kerongkongan, dan Lambung",
        questions: [
            {
                question: "Gigi berfungsi untuk ...",
                options: [
                    "Menyerap air",
                    "Mengunyah dan menghancurkan makanan",
                    "Menghasilkan empedu",
                    "Menyerap vitamin"
                ],
                answer: 1,
                explanation: "Gigi memotong, merobek, dan menghaluskan makanan agar lebih mudah ditelan."
            },
            {
                question: "Enzim dalam air liur yang membantu mencerna karbohidrat adalah ...",
                options: ["Pepsin", "Lipase", "Amilase", "Tripsin"],
                answer: 2,
                explanation: "Amilase membantu memecah pati menjadi gula yang lebih sederhana."
            },
            {
                question: "Gerakan meremas makanan di kerongkongan disebut ...",
                options: ["Difusi", "Peristaltik", "Filtrasi", "Evaporasi"],
                answer: 1,
                explanation: "Gerakan peristaltik mendorong makanan menuju lambung."
            },
            {
                question: "Apa fungsi utama lambung?",
                options: [
                    "Menyerap sebagian besar nutrisi",
                    "Mengaduk dan mencerna makanan",
                    "Menghasilkan air liur",
                    "Menyimpan empedu"
                ],
                answer: 1,
                explanation: "Lambung mengaduk makanan dan mencampurnya dengan cairan lambung."
            },
            {
                question: "Enzim pepsin berfungsi membantu mencerna ...",
                options: ["Lemak", "Vitamin", "Protein", "Mineral"],
                answer: 2,
                explanation: "Pepsin membantu memecah protein menjadi bagian yang lebih kecil."
            }
        ]
    },

    {
        title: "Usus Halus, Usus Besar, Rektum, dan Anus",
        questions: [
            {
                question: "Bagian pertama dari usus halus disebut ...",
                options: ["Ileum", "Kolon", "Duodenum", "Rektum"],
                answer: 2,
                explanation: "Duodenum atau usus dua belas jari adalah bagian pertama dari usus halus."
            },
            {
                question: "Tonjolan kecil pada dinding usus halus disebut ...",
                options: ["Alveolus", "Vili", "Nefron", "Neuron"],
                answer: 1,
                explanation: "Vili memperluas permukaan usus halus sehingga penyerapan nutrisi lebih efektif."
            },
            {
                question: "Fungsi utama usus besar adalah ...",
                options: [
                    "Mengunyah makanan",
                    "Menyerap air dan membantu membentuk feses",
                    "Menghasilkan air liur",
                    "Mencerna protein"
                ],
                answer: 1,
                explanation: "Usus besar menyerap air dan membantu membentuk feses dari sisa makanan."
            },
            {
                question: "Tempat penyimpanan sementara feses adalah ...",
                options: ["Lambung", "Rektum", "Duodenum", "Pankreas"],
                answer: 1,
                explanation: "Rektum menampung feses sebelum dikeluarkan dari tubuh."
            },
            {
                question: "Feses dikeluarkan dari tubuh melalui ...",
                options: ["Mulut", "Kerongkongan", "Anus", "Usus halus"],
                answer: 2,
                explanation: "Anus merupakan lubang tempat keluarnya feses."
            }
        ]
    },

    {
        title: "Hati, Pankreas, Enzim, dan Zat Makanan",
        questions: [
            {
                question: "Cairan empedu membantu pencernaan dengan cara ...",
                options: [
                    "Mengemulsikan lemak",
                    "Mengubah protein menjadi glukosa",
                    "Mencerna pati",
                    "Menyerap air"
                ],
                answer: 0,
                explanation: "Empedu membantu memecah lemak menjadi butiran kecil agar lebih mudah dicerna oleh enzim lipase."
            },
            {
                question: "Enzim amilase berfungsi membantu mencerna ...",
                options: ["Protein", "Lemak", "Karbohidrat", "Vitamin"],
                answer: 2,
                explanation: "Amilase membantu memecah pati atau karbohidrat menjadi gula yang lebih sederhana."
            },
            {
                question: "Enzim lipase berfungsi membantu mencerna ...",
                options: ["Lemak", "Protein", "Mineral", "Air"],
                answer: 0,
                explanation: "Lipase memecah lemak menjadi asam lemak dan monogliserida."
            },
            {
                question: "Enzim yang membantu mencerna protein adalah ...",
                options: ["Amilase", "Lipase", "Protease", "Laktase"],
                answer: 2,
                explanation: "Protease merupakan kelompok enzim yang membantu memecah protein menjadi bagian lebih sederhana."
            },
            {
                question: "Zat makanan yang menjadi sumber energi utama tubuh adalah ...",
                options: ["Karbohidrat", "Mineral", "Air", "Vitamin"],
                answer: 0,
                explanation: "Karbohidrat merupakan salah satu sumber energi utama bagi tubuh."
            }
        ]
    }
];

// ===================================
// PENGATURAN KUIS
// ===================================

const PASS_SCORE = 100;
const QUESTIONS_PER_LEVEL = 5;

let progress = {
    unlocked: 1
};

let currentLevel = 0;
let currentQuestion = 0;
let correctAnswers = 0;
let answered = false;

// ===================================
// MENGAMBIL ELEMEN HTML
// ===================================

const levelSection = document.getElementById("levelSection");
const gameSection = document.getElementById("gameSection");
const resultSection = document.getElementById("resultSection");

const levelGrid = document.getElementById("levelGrid");

const levelLabel = document.getElementById("levelLabel");
const levelTitle = document.getElementById("levelTitle");
const questionCounter = document.getElementById("questionCounter");
const questionProgressBar = document.getElementById("questionProgressBar");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerFeedback = document.getElementById("answerFeedback");
const nextButton = document.getElementById("nextButton");

const finalScore = document.getElementById("finalScore");
const correctAnswerCount = document.getElementById("correctAnswerCount");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const retryButton = document.getElementById("retryButton");
const levelMenuButton = document.getElementById("levelMenuButton");
const backButton = document.getElementById("backButton");


// ===================================
// MENGATUR TAMPILAN HALAMAN
// ===================================

function showSection(section) {
    levelSection.classList.add("hidden");
    gameSection.classList.add("hidden");
    resultSection.classList.add("hidden");

    section.classList.remove("hidden");
}

// ===================================
// MENAMPILKAN DAFTAR LEVEL
// ===================================


function renderLevels() {
    levelGrid.innerHTML = "";

    quizLevels.forEach((level, index) => {
        const number = index + 1;

        // Hanya level pertama yang terbuka pada awal permainan.
        // Level berikutnya terbuka setelah level sebelumnya mendapat 100.
        const unlocked = number <= progress.unlocked;

        const card = document.createElement("button");

        card.type = "button";
        card.className = "level-card";

        if (!unlocked) {
            card.classList.add("locked");
        }

        card.disabled = !unlocked;

        card.innerHTML = `
            <span class="level-number">LEVEL ${number}</span>
            <h3>${level.title}</h3>
            <p>5 Soal</p>
            <span>${unlocked ? "Mulai Level →" : "🔒 Terkunci"}</span>
        `;

        if (unlocked) {
            card.addEventListener("click", () => {
                startLevel(index);
            });
        }

        levelGrid.appendChild(card);
    });
}

// ===================================
// MEMULAI LEVEL
// ===================================

function startLevel(index) {
    currentLevel = index;
    currentQuestion = 0;
    correctAnswers = 0;
    answered = false;

    levelLabel.textContent = `LEVEL ${index + 1}`;
    levelTitle.textContent = quizLevels[index].title;

    startBackgroundMusic();

    showSection(gameSection);
    showQuestion();
}

// ===================================
// MENAMPILKAN SOAL
// ===================================

function showQuestion() {
    const question = quizLevels[currentLevel].questions[currentQuestion];

    answered = false;

    questionCounter.textContent =
        `Soal ${currentQuestion + 1} dari ${QUESTIONS_PER_LEVEL}`;

    questionNumber.textContent = `0${currentQuestion + 1}`;
    questionText.textContent = question.question;

    questionProgressBar.style.width =
        `${((currentQuestion + 1) / QUESTIONS_PER_LEVEL) * 100}%`;

    answerOptions.innerHTML = "";

    answerFeedback.classList.add("hidden");
    nextButton.classList.add("hidden");
    nextButton.disabled = true;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answerOptions.appendChild(button);
    });
}

// ===================================
// MEMERIKSA JAWABAN
// ===================================

function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;

    const question = quizLevels[currentLevel].questions[currentQuestion];

    const buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.answer) {
        correctAnswers++;

        answerFeedback.textContent =
            "Benar! " + question.explanation;

        answerFeedback.className =
            "answer-feedback correct";

    } else {
        selectedButton.classList.add("wrong");

        answerFeedback.textContent =
            "Belum tepat. " + question.explanation;

        answerFeedback.className =
            "answer-feedback wrong";
    }

    nextButton.textContent =
        currentQuestion === QUESTIONS_PER_LEVEL - 1
            ? "Lihat Hasil"
            : "Soal Berikutnya";

    nextButton.classList.remove("hidden");
    nextButton.disabled = false;
}

// ===================================
// MENAMPILKAN HASIL KUIS
// ===================================


function showResult() {
    stopBackgroundMusic();

    const score = Math.round(
        (correctAnswers / QUESTIONS_PER_LEVEL) * 100
    );

    const passed = score === PASS_SCORE;
    const levelNumber = currentLevel + 1;

    finalScore.textContent = score;

    correctAnswerCount.textContent =
        `${correctAnswers} dari ${QUESTIONS_PER_LEVEL} soal`;

    if (passed) {
        if (levelNumber < quizLevels.length) {
            progress.unlocked = Math.max(
                progress.unlocked,
                levelNumber + 1
            );
        }

        resultIcon.textContent = "🎉";
        resultTitle.textContent = "Sempurna! Level Berhasil!";

        resultMessage.textContent =
            levelNumber === quizLevels.length
                ? "Luar biasa! Kamu berhasil menyelesaikan seluruh 5 level ANATOMIA!"
                : "Semua jawabanmu benar! Level berikutnya sekarang sudah terbuka.";

    } else {
        resultIcon.textContent = "📚";
        resultTitle.textContent = "Belum Berhasil!";

        resultMessage.textContent =
            "Kamu harus menjawab semua 5 soal dengan benar untuk membuka level berikutnya. Silakan ulangi level ini.";
    }

    showSection(resultSection);
}

// ===================================
// TOMBOL SOAL BERIKUTNYA
// ===================================

nextButton.addEventListener("click", () => {
    if (!answered) return;

    if (currentQuestion < QUESTIONS_PER_LEVEL - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

// ===================================
// TOMBOL ULANGI KUIS
// ===================================

retryButton.addEventListener("click", () => {
    startLevel(currentLevel);
});

// ===================================
// KEMBALI KE MENU LEVEL
// ===================================

levelMenuButton.addEventListener("click", () => {
    renderLevels();
    showSection(levelSection);
});

backButton.addEventListener("click", () => {
    renderLevels();
    showSection(levelSection);
});

// ===================================
// MENJALANKAN KUIS
// ===================================

renderLevels();
showSection(levelSection);

// Menghentikan musik saat meninggalkan halaman

window.addEventListener("pagehide", stopBackgroundMusic);

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        stopBackgroundMusic();
    });
});
