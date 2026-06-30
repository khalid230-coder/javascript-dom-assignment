const passwordDisplay = document.getElementById('password-display');
const generateBtn = document.getElementById('generate-btn');

function generatePassword(length = 12) {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = "";
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    return password;
}

generateBtn.addEventListener('click', () => {
    // Generates a random secure password of 12 characters (exceeds the 8 min requirement)
    passwordDisplay.value = generatePassword(12);
});