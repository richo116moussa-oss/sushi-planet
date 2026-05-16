document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));

    // 2. Tab Navigation Active State on Scroll
    const sections = document.querySelectorAll('.menu-section');
    const navLinks = document.querySelectorAll('.category-link');
    const categoryNav = document.querySelector('.category-nav');
    const headerHeight = document.querySelector('.header').offsetHeight + categoryNav.offsetHeight + 10;

    let isScrolling = false;
    let isAutoScrolling = false;
    let currentActiveSection = '';
    const categoryList = document.querySelector('.category-list');

    // 3. Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Temporarily disable scroll tracking to prevent tab thrashing
                isAutoScrolling = true;
                
                // Update active tab immediately
                currentActiveSection = targetId;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === targetId) {
                        link.classList.add('active');
                        const scrollPos = link.offsetLeft - (categoryList.offsetWidth / 2) + (link.offsetWidth / 2);
                        categoryList.scrollTo({ left: scrollPos, behavior: 'smooth' });
                    }
                });

                const yOffset = -headerHeight + 10; 
                const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;

                window.scrollTo({
                    top: y,
                    behavior: 'smooth'
                });
                
                // Re-enable scroll tracking after smooth scroll finishes
                setTimeout(() => {
                    isAutoScrolling = false;
                }, 800);
            }
        });
    });

    window.addEventListener('scroll', () => {
        if (isAutoScrolling) return;
        
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                let current = '';
                const scrollY = window.pageYOffset;

                sections.forEach(section => {
                    const sectionTop = section.offsetTop - headerHeight - 150;
                    const sectionHeight = section.clientHeight;

                    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                        current = section.getAttribute('id');
                    }
                });

                // Fallback for bottom of page
                if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
                    current = sections[sections.length - 1].getAttribute('id');
                }

                // Only update DOM if the active section actually changed
                if (current !== currentActiveSection && current !== '') {
                    currentActiveSection = current;
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href').substring(1) === current) {
                            link.classList.add('active');
                            
                            // Smooth scroll the active tab into view in the horizontal menu
                            const scrollPos = link.offsetLeft - (categoryList.offsetWidth / 2) + (link.offsetWidth / 2);
                            categoryList.scrollTo({ left: scrollPos, behavior: 'smooth' });
                        }
                    });
                }
                
                isScrolling = false;
            });
            isScrolling = true;
        }
    }, { passive: true });
});
