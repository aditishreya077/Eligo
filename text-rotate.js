/**
 * Text Rotate Animation (Vanilla JS)
 */
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('rotate-text');
    if (!el) return;

    const words = ["Opportunities", "Schemes", "Entitlements", "Benefits", "Support"];
    let currentIdx = 0;
    
    el.style.display = 'inline-block';
    
    // Explicitly set gradient class if it's missing or inherited improperly
    if(!el.classList.contains('text-gradient')) {
        el.classList.add('text-gradient');
    }

    async function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function rotate() {
        while (true) {
            const nextWord = words[currentIdx];
            
            // Fade out
            el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            el.style.transform = 'translateY(-10px)';
            el.style.opacity = '0';
            
            await sleep(400); // wait for fade out
            
            // Swap text
            el.textContent = nextWord;
            
            // Jump down invisibly
            el.style.transition = 'none';
            el.style.transform = 'translateY(10px)';
            
            // Trigger reflow
            void el.offsetWidth;
            
            // Fade in naturally
            el.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
            el.style.transform = 'translateY(0)';
            el.style.opacity = '1';
            
            await sleep(2500); // Hang on screen
            
            currentIdx = (currentIdx + 1) % words.length;
        }
    }

    // Give it a split second on initial load
    setTimeout(rotate, 1500);
});
