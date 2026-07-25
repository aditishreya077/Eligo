/**
 * Spotlight Cursor Effect (Vanilla JS)
 * Adapted from custom-cursor.md
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.createElement('canvas');
    canvas.id = 'spotlight-canvas';
    
    // Explicit fixed styling to mirror absolute coverage
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let mouseX = -1000;
    let mouseY = -1000;

    const config = {
        radius: 200,
        brightness: 0.15,
        color: '#ffffff'
    };

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    const handleMouseMove = (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    };

    const handleMouseLeave = () => {
        mouseX = -1000;
        mouseY = -1000;
    };

    const hexToRgb = (hex) => {
        const bigint = parseInt(hex.slice(1), 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return `${r},${g},${b}`;
    };

    const rgbColor = hexToRgb(config.color);

    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (mouseX !== -1000 && mouseY !== -1000) {
            const gradient = ctx.createRadialGradient(
                mouseX, mouseY, 0,
                mouseX, mouseY, config.radius
            );
            gradient.addColorStop(0, `rgba(${rgbColor}, ${config.brightness})`);
            gradient.addColorStop(1, 'rgba(0,0,0,0)');

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        requestAnimationFrame(draw);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    // Start animation loop
    requestAnimationFrame(draw);
});
