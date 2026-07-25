/**
 * Custom Dropdown UI (Vanilla JS Shadcn Select Adaptation)
 */
function initDropdowns() {
    const selects = document.querySelectorAll('select.field-input');
    
    // Purge existing custom wrappers if re-initializing
    document.querySelectorAll('.custom-select-wrapper').forEach(w => {
        const select = w.querySelector('select');
        if (select) {
            select.style.display = '';
            w.parentNode.insertBefore(select, w);
            w.remove();
        }
    });

    selects.forEach(select => {
        select.style.display = 'none'; // Hide native select
        
        const wrapper = document.createElement('div');
        wrapper.className = 'custom-select-wrapper';
        
        select.parentNode.insertBefore(wrapper, select);
        wrapper.appendChild(select);
        
        const trigger = document.createElement('div');
        trigger.className = 'custom-select-trigger';
        
        // Find selected option
        const selectedText = select.options[select.selectedIndex] ? select.options[select.selectedIndex].text : '';
        trigger.innerHTML = `<span>${selectedText}</span><svg width="12" height="12" viewBox="0 0 12 12"><path fill="rgba(255,255,255,0.4)" d="M6 8L1 3h10z"/></svg>`;
        wrapper.appendChild(trigger);
        
        const optionsList = document.createElement('ul');
        optionsList.className = 'custom-select-options';
        
        Array.from(select.options).forEach((option) => {
            if (!option.value) return; // Ignore empty/placeholders
            const li = document.createElement('li');
            li.className = 'custom-select-option';
            
            // Copy indicator structure contextually simulating checkmarks
            li.innerHTML = `<span>${option.text}</span>`;
            
            li.addEventListener('click', () => {
                select.value = option.value;
                trigger.querySelector('span').textContent = option.text;
                optionsList.classList.remove('open');
                trigger.classList.remove('active');
            });
            optionsList.appendChild(li);
        });
        
        wrapper.appendChild(optionsList);
        
        // Add scroll area to selects with many options (e.g. the state dropdown)
        if (select.id === 'state') {
            optionsList.classList.add('scroll-area');
        }
        
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = optionsList.classList.contains('open');
            document.querySelectorAll('.custom-select-options').forEach(el => el.classList.remove('open'));
            document.querySelectorAll('.custom-select-trigger').forEach(el => el.classList.remove('active'));
            if (!isOpen) { 
                optionsList.classList.add('open');
                trigger.classList.add('active');
            }
        });
    });
    
    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select-options').forEach(el => el.classList.remove('open'));
        document.querySelectorAll('.custom-select-trigger').forEach(el => el.classList.remove('active'));
    });
}

document.addEventListener('DOMContentLoaded', initDropdowns);
document.addEventListener('translationsUpdated', initDropdowns);
