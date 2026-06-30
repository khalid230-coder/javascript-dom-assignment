const generateGradientBtn = document.getElementById('generate-gradient-btn');
const cssCode = document.getElementById('css-code');

// Helper to get random hex string
function getHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

generateGradientBtn.addEventListener('click', () => {
    const color1 = getHexColor();
    const color2 = getHexColor();
    const gradientString = `linear-gradient(to right, ${color1}, ${color2})`;

    // Applying structural style changes dynamically to the DOM layout
    document.body.style.background = gradientString;
    cssCode.textContent = `background: ${gradientString};`;
});