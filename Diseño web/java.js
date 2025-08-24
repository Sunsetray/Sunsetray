function positionMenu(position) {
    const container = document.querySelector('.container');
    const buttons = document.querySelectorAll('.position-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (position === 'right') {
        container.style.flexDirection = 'row-reverse';
    } else {
        container.style.flexDirection = 'row';
    }
}
function toggleMenu() {
    const menu = document.querySelector('.menusecundario');
    menu.classList.toggle('active');
    const toggleBtn = document.querySelector('.menu-toggle');
            if (menu.classList.contains('active')) {
                toggleBtn.textContent = '✖ Ocultar Menú';
            } else {
                toggleBtn.textContent = '☰ Mostrar Menú';
            }
        }
        // Efecto de carga inicial
        document.addEventListener('DOMContentLoaded', function() {
            const menuItems = document.querySelectorAll('.items');
            menuItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                setTimeout(() => {
                    item.style.transition = 'all 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, 100 * index);
            });
        });
        // Efecto de scroll suave para los enlaces
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });