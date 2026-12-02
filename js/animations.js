/**
 * Animations Module
 * Respects prefers-reduced-motion, provides scroll reveal & interactive diagram features
 */
export function initAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Interactive pipeline steps click/hover
    const pipelineSteps = document.querySelectorAll('.pipeline-step');
    pipelineSteps.forEach(step => {
        step.addEventListener('mouseenter', () => {
            pipelineSteps.forEach(s => s.style.opacity = '0.5');
            step.style.opacity = '1';
        });
        step.addEventListener('mouseleave', () => {
            pipelineSteps.forEach(s => s.style.opacity = '1');
        });
    });


    if (prefersReducedMotion) {
        return; // Skip motion animations
    }

    // Check if GSAP is available
    if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);

        // Hero entrance
        window.gsap.from('.hero-badge-wrap', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out', delay: 0.1 });
        window.gsap.from('.hero-title', { opacity: 0, y: 25, duration: 0.9, ease: 'power2.out', delay: 0.2 });
        window.gsap.from('.hero-bio', { opacity: 0, y: 20, duration: 0.9, ease: 'power2.out', delay: 0.35 });
        window.gsap.from('.hero-actions', { opacity: 0, y: 20, duration: 0.9, ease: 'power2.out', delay: 0.5 });
        window.gsap.from('.portrait-wrapper', { opacity: 0, scale: 0.96, duration: 1.1, ease: 'power2.out', delay: 0.3 });

        // Section reveals
        const revealElements = document.querySelectorAll('.philosophy-card, .stack-category-card, .project-card, .system-card, .education-card');
        revealElements.forEach(el => {
            window.gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 30,
                duration: 0.7,
                ease: 'power2.out'
            });
        });
    } else {
        // Fallback IntersectionObserver animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const animatables = document.querySelectorAll('.philosophy-card, .stack-category-card, .project-card, .system-card, .education-card');
        animatables.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }
}
