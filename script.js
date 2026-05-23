document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav a');
    console.log('Найдено ссылок:', navLinks.length);
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href');
            console.log('Клик по ссылке', targetId);
            
            let targetSection = document.querySelector(targetId);
            console.log('Найдена секция:', targetSection);
            
            if (targetSection) {
                // Исправление: явно получаем DOM-элемент
                targetSection = targetSection.nodeType === 1 ? targetSection : targetSection[0];
                
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                setTimeout(() => {
                    targetSection.classList.add('highlight');
                    setTimeout(() => {
                        targetSection.classList.remove('highlight');
                    }, 1500);
                }, 400);
            } else {
                console.log('Секция не найдена! Проверь id в HTML');
            }
        });
    });
});