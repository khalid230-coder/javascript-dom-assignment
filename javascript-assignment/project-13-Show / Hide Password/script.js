const passwordField = document.getElementById('password-field');
const toggleCheckbox = document.getElementById('toggle-checkbox');

toggleCheckbox.addEventListener('change', () => {
    // Toggles between masked field 'password' and clear text representation
    if (toggleCheckbox.checked) {
        passwordField.type = 'text';
    } else {
        passwordField.type = 'password';
    }
});