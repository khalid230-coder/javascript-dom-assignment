const dobInput = document.getElementById('dob');
const calculateBtn = document.getElementById('calculate-btn');
const resultDiv = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
    const dobValue = dobInput.value;
    if (dobValue === "") {
        resultDiv.textContent = "Please select a date first!";
        return;
    }

    const dob = new Date(dobValue);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    // Adjust age if birthday hasn't occurred yet this year
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    resultDiv.textContent = `Your Age: ${age} Years`;
});