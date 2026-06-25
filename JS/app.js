/**
 * CORE FRAMELESS APP CONTROLLER
 * Logic handling mobile layouts, typing emulation, and Intersection Observers.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initIntersectionObservers();
    if (document.getElementById('typing-engine')) {
        initTypingEngine();
    }
});

/* Mobile Menu & Dynamic Navigation */
function initNavigation() {
    const burger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!burger || !navMenu) return;

    burger.addEventListener('click', () => {
        const isExpanded = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('open');
    });
}

/* Scroll Animation Framework using Intersection Observers */
function initIntersectionObservers() {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    
    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If target contains automated skill bars, animate width injection
                const fillableBars = entry.target.querySelectorAll('.skill-bar-fill');
                fillableBars.forEach(bar => {
                    bar.style.width = bar.getAttribute('data-percentage');
                });

                // If target contains numbers, trigger counter
                const countables = entry.target.querySelectorAll('.counter-trigger');
                countables.forEach(triggerCounter);

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll, .skills-bento').forEach(el => {
        elementObserver.observe(el);
    });
}

/* Linear-styled Typing Simulation */
function initTypingEngine() {
    const target = document.getElementById('typing-engine');
    const logs = ["Computer Science Engineer", "Frontend Architect", "AI Integration Enthusiast"];
    let wordIdx = 0, letterIdx = 0, deleting = false;
    
    function process() {
        const current = logs[wordIdx];
        if (!deleting) {
            target.textContent = current.substring(0, letterIdx + 1);
            letterIdx++;
            if (letterIdx === current.length) { deleting = true; setTimeout(process, 2000); return; }
        } else {
            target.textContent = current.substring(0, letterIdx - 1);
            letterIdx--;
            if (letterIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % logs.length; }
        }
        setTimeout(process, deleting ? 50 : 100);
    }
    process();
}

/* Native Counter Animation Engine */
function triggerCounter(element) {
    const target = +element.getAttribute('data-target');
    let current = 0;
    const speed = target / 50;
    
    const update = () => {
        current += speed;
        if (current < target) {
            element.textContent = Math.ceil(current);
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    };
    update();
}