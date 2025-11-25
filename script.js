// TIMER 
let sec = 0;
let timer = null;

function startTimer() {
    if (timer !== null) return;

    timer = setInterval(() => {
        sec++;
        document.getElementById('times').textContent = sec;
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    clearInterval(timer);
    timer = null;
    sec = 0;
    document.getElementById('times').textContent = sec;
}

document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('stop').addEventListener('click', stopTimer);
document.getElementById('reset').addEventListener('click', resetTimer);


const quotes = [
    { text: "Har din ek nayi shuruaat hoti hai.", author: "" },
    { text: "Jo mehnat se milta hai, woh kismat se nahi milta.", author: "" },
    { text: "Kisi bhi kaam ki shuruaat karna hi sabse badi jeet hoti hai.", author: "" },
    { text: "Samay bahut keemti hota hai, ise sahi jagah lagao.", author: "" },
    { text: "Khud par bharosa rakho, duniya ek din maan jayegi.", author: "" }
];


let index = 0;

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const nextBtn = document.getElementById("nextBtn");

function showQuote() {
    quoteText.textContent = quotes[index].text;
    quoteAuthor.textContent = quotes[index].author;
}

nextBtn.addEventListener("click", () => {
    index = (index + 1) % quotes.length;
    showQuote();
});


showQuote();
