const calculateBtn = document.getElementById('calculate-result-btn');
const resultDisplay = document.getElementById('result-display');

calculateBtn.addEventListener('click', () => {
    const b = parseFloat(document.getElementById('marks-bangla').value);
    const e = parseFloat(document.getElementById('marks-english').value);
    const m = parseFloat(document.getElementById('marks-math').value);

    if (isNaN(b) || isNaN(e) || isNaN(m) || b<0 || b>100 || e<0 || e>100 || m<0 || m>100) {
        resultDisplay.textContent = "Please enter valid marks between 0 and 100 for all subjects.";
        return;
    }

    const total = b + e + m;
    const average = total / 3;
    let grade = "";

    // Grade validation system
    if (average >= 80) grade = "A+";
    else if (average >= 70) grade = "A";
    else if (average >= 60) grade = "B";
    else if (average >= 50) grade = "C";
    else grade = "Fail";

    resultDisplay.innerHTML = `Total: ${total}, <br>Average: ${average.toFixed(2)}, <br>Grade: ${grade}`;
});