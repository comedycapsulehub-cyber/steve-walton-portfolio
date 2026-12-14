
document.documentElement.classList.add("editor-motion-ready");

// SCROLL REVEAL ANIMATIONS
(() => {
    const targets = document.querySelectorAll(
        ".intro, .section-heading, .project-card, .showreel, .about-image, .about-content, .service-item, .process-grid > div, .contact"
    );

    targets.forEach(item => item.classList.add("editor-reveal"));

    if (!("IntersectionObserver" in window)) {
        targets.forEach(item => item.classList.add("editor-in"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("editor-in");
                currentObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    targets.forEach(item => observer.observe(item));
})();

// PROJECT CARD MOUSE MOVEMENT
(() => {
    const desktopPointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!desktopPointer.matches || reducedMotion.matches) return;

    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("pointermove", event => {
            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            card.style.setProperty("--pointer-x", `${x * 2}px`);
            card.style.setProperty("--pointer-y", `${y * 2}px`);
        });

        card.addEventListener("pointerleave", () => {
            card.style.removeProperty("--pointer-x");
            card.style.removeProperty("--pointer-y");
        });
    });
})();
