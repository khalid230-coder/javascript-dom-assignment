const liveInput = document.getElementById('live-input');
const previewOutput = document.getElementById('preview-output');

liveInput.addEventListener('input', () => {
    const value = liveInput.value.trim();
    
    // Falling back to custom placeholder string if value is empty
    if (value === "") {
        previewOutput.textContent = "Type Something...";
    } else {
        previewOutput.textContent = liveInput.value;
    }
});