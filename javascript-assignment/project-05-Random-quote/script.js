// Array containing 5 custom quotes
const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" }
];

const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const quoteBtn = document.getElementById('quote-btn');

quoteBtn.addEventListener('click', () => {
    // Generate an index between 0 and 4
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];

    quoteText.textContent = `"${selectedQuote.text}"`;
    authorText.textContent = `- ${selectedQuote.author}`;
});