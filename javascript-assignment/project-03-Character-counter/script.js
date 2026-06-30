const textInput = document.getElementById('text-input');
const charCount = document.getElementById('char-count');
const wordCount = document.getElementById('word-count');

textInput.addEventListener('input', () => {
    const text = textInput.value;
    charCount.textContent = text.length;
    const words = text.trim().split(/\s+/);
    wordCount.textContent = text.trim() === "" ? 0 : words.length;
});