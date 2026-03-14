document.addEventListener("DOMContentLoaded", () => {
    const ease = "power4.inOut";

    document.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");

            if (href && !href.startsWith("#") && href !== window.location.pathname) {
                e.preventDefault();

                animationTransition().then(() => {
                    window.location.href = href;
                });
            }
        });
    });

    revealTransition().then(() => {
        gsap.set(".block", { visibility: "hidden" });
    });

    function revealTransition() {
        return new Promise(resolve => {
            gsap.set(".block", { scaleY: 1, visibility: "visible" });
            gsap.to(".block", {
                scaleY: 0,
                duration: 1,
                stagger: {          // ← ye missing tha
                    each: 0.1,
                    from: "start",
                    grid: [2, 5],
                    axis: "x",
                },
                ease: ease,
                onComplete: resolve
            });
        });
    }

    function animationTransition() {
        return new Promise(resolve => {
            gsap.set(".block", { scaleY: 0, visibility: "visible" });
            gsap.to(".block", {
                scaleY: 1,
                duration: 1,
                stagger: {
                    each: 0.1,
                    from: "start",
                    grid: [2, 5],
                    axis: "x",
                },
                ease: ease,
                onComplete: resolve
            });
        });
    }
});