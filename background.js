/**
 * Background Paths Controller
 * Matches specific curve definitions and stroke-dashoffset animations
 */
document.addEventListener('DOMContentLoaded', () => {
    const container1 = document.getElementById('floating-paths-1');
    const container2 = document.getElementById('floating-paths-2');
    
    if(!container1 || !container2) return;

    function createPaths(svg, position) {
        const animatedPaths = [];
        for (let i = 0; i < 36; i++) {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            
            // Replicate the exact cubic bezier string from exact reference matching React props
            const d = `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`;
            
            path.setAttribute("d", d);
            path.setAttribute("stroke", "currentColor");
            path.setAttribute("fill", "transparent");
            path.setAttribute("stroke-width", String(0.5 + i * 0.03));
            path.setAttribute("stroke-opacity", String(0.1 + i * 0.03));
            svg.appendChild(path);
            
            // Get path length for dash array manipulation to mimic pathLength/pathOffset from framer-motion
            const length = path.getTotalLength();
            path.style.strokeDasharray = `${length} ${length}`;
            
            animatedPaths.push({
                element: path,
                length: length,
                duration: 20000 + Math.random() * 10000,
            });
        }
        return animatedPaths;
    }

    const paths1 = createPaths(container1, 1);
    const paths2 = createPaths(container2, -1);
    const allPaths = [...paths1, ...paths2];

    function animate(time) {
        allPaths.forEach(p => {
            // Calculate a linear 0 -> 1 progress over duration
            const phase = (time % p.duration) / p.duration;
            // Create a triangle wave: 0 -> 1 -> 0
            let t = phase * 2;
            if (t > 1) t = 2 - t;
            
            // Match Framer motion `pathOffset: [0, 1, 0]` meaning shifting the dash offset by full length
            p.element.style.strokeDashoffset = (t * p.length) + "px";
            
            // Match Framer motion `opacity: [0.3, 0.6, 0.3]`
            p.element.style.opacity = String(0.3 + (t * 0.3));
        });
        requestAnimationFrame(animate);
    }
    
    requestAnimationFrame(animate);
});

