let timer = null;
let seconds = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

startBtn.addEventListener('click', () => {
    // Guard clause prevents spawning multiple redundant interval engines running concurrently
    if (timer !== null) return; 

    timer = setInterval(() => {
        seconds++;
        display.textContent = `${seconds} Seconds`;
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    display.textContent = `${seconds} Seconds`;
});