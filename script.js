const allMessages = [
    { text: "Your bank account is blocked. Verify now!", answer: "fake" },
    { text: "Amazon: Your order has been delivered.", answer: "real" },
    { text: "Win ₹50,000 cash prize. Click here!", answer: "fake" },
    { text: "Google alert: New login detected.", answer: "real" },
    { text: "Your ATM card will expire today.", answer: "fake" },
    { text: "IRCTC: Ticket booked successfully.", answer: "real" },
    { text: "Your Paytm KYC is pending.", answer: "fake" },
    { text: "Microsoft security update completed.", answer: "real" },
    { text: "Free Netflix subscription waiting!", answer: "fake" },
    { text: "Bank OTP: Do not share with anyone.", answer: "real" },

    { text: "Your account will be deleted in 2 hours.", answer: "fake" },
    { text: "LinkedIn: New connection request.", answer: "real" },
    { text: "Claim free mobile recharge now!", answer: "fake" },
    { text: "Apple ID sign-in request detected.", answer: "real" },
    { text: "Urgent: Income tax refund pending.", answer: "fake" },
    { text: "Swiggy: Your food is out for delivery.", answer: "real" },
    { text: "WhatsApp verification expired.", answer: "fake" },
    { text: "Dropbox: File shared with you.", answer: "real" },
    { text: "You won UK lottery!", answer: "fake" },
    { text: "Zoom meeting reminder.", answer: "real" },

    { text: "Click here to unlock your phone.", answer: "fake" },
    { text: "Facebook login alert.", answer: "real" },
    { text: "Your SIM will be blocked today.", answer: "fake" },
    { text: "Coursera course enrollment confirmed.", answer: "real" },
    { text: "Urgent loan approval message.", answer: "fake" },
    { text: "GitHub: New repository invite.", answer: "real" },
    { text: "Police notice sent to your number.", answer: "fake" },
    { text: "Google Drive storage almost full.", answer: "real" },
    { text: "Recharge cashback expiring today!", answer: "fake" },
    { text: "College portal password changed.", answer: "real" }
];

let roundQuestions = [];
let currentIndex = 0;
let score = 0;

const messageBox = document.getElementById("message");
const resultText = document.getElementById("result");
const scoreText = document.getElementById("score");
const questionCount = document.getElementById("question-count");
const nextRoundBtn = document.getElementById("nextRound");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startRound() {
    score = 0;
    currentIndex = 0;
    resultText.textContent = "";
    scoreText.textContent = "";
    nextRoundBtn.style.display = "none";

    roundQuestions = shuffle([...allMessages]).slice(0, 5);
    showQuestion();
}

function showQuestion() {
    messageBox.textContent = roundQuestions[currentIndex].text;
    questionCount.textContent = `Question ${currentIndex + 1} of 5`;
}

function checkAnswer(userAnswer) {
    if (userAnswer === roundQuestions[currentIndex].answer) {
        score++;
        resultText.textContent = "✔ Correct!";
        resultText.style.color = "#22c55e";
    } else {
        resultText.textContent = "❌ Wrong!";
        resultText.style.color = "#ef4444";
    }

    currentIndex++;

    if (currentIndex < 5) {
        setTimeout(showQuestion, 800);
    } else {
        setTimeout(endRound, 800);
    }
}

function endRound() {
    messageBox.textContent = "🎉 Round Completed!";
    questionCount.textContent = "";
    resultText.textContent = "";
    scoreText.textContent = `Final Score: ${score} / 5`;
    nextRoundBtn.style.display = "block";
}

startRound();
