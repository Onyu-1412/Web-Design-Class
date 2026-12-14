
gsap.registerPlugin(Flip, ScrollTrigger);

gsap.config({ force3D: false });

let flipCtx;

function createAnimation() {

    // Reset the previous animation when resizing
    if (flipCtx) {
        flipCtx.revert();
    }

    flipCtx = gsap.context(() => {

        const titleWords = gsap.utils.toArray(".title span");
        const heroWords = gsap.utils.toArray(".hero-title span");

        // Respect reduced-motion preferences
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        // Calculate the starting positions
        const startPositions = titleWords.map((word, i) => {
            return Flip.fit(word, heroWords[i], {
                scale: true,
                getVars: true
            });
        });

        // Create a scroll-controlled timeline
        const timeline = gsap.timeline({
            scrollTrigger: {
            trigger: "#intro",
            start: "top top",
            end: () => "+=" + window.innerHeight * 1.3,
            scrub: true,
            pin: true,
            pinSpacing: true
        }
});


        // Move each word from the center to the header
        titleWords.forEach((word, i) => {

            timeline.fromTo(
                word,
                startPositions[i],
                {
                    x: 0,
                    y: 0,
                    scaleX: 1,
                    scaleY: 1,
                    duration: 1,
                    ease: "none"
                },
                0
            );

        });

        // Fade in the navigation bar background
        timeline.fromTo(".bar-bg",
            {
                autoAlpha: 0
            },
            {
                autoAlpha: 1,
                duration: 0.6,
                ease: "none"
            },
            0.4
        );

        // Fade in the navigation links
        timeline.fromTo("#headbar",
            {
                autoAlpha: 0,
                y: -10
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.5,
                ease: "none"
            },
            0.5
        );

        // Fade in the main content
        timeline.fromTo(".intro-content",
            {
                autoAlpha: 0
            },
            {
                autoAlpha: 1,
                duration: 0.55,
                ease: "none"
            },
            1.05
        );

        // Keep the screen stationary
        timeline.to({}, {
            duration: 0.6
        });

    });

    ScrollTrigger.refresh();
}

createAnimation();

window.addEventListener("resize", createAnimation);

function createTextPrism(selector, axis, direction) {

    const element = document.querySelector(selector);

    if (!element || element.classList.contains("role-prism")) {
        return;
    }

    const word = element.textContent.trim();

    element.classList.add(
        "role-prism",
        axis === "y" ? "prism-y" : "prism-x"
    );

    const rotor = document.createElement("span");
    rotor.className = "prism-rotor";

    // Create four identical faces

    for (let i = 0; i < 4; i++) {

        const face = document.createElement("span");

        face.className = "prism-face";
        face.textContent = word;
        face.style.setProperty("--side", i);

        if (i !== 0) {
            face.setAttribute("aria-hidden", "true");
        }

        rotor.appendChild(face);
    }

    element.replaceChildren(rotor);

    // Calculate the depth of the prism

    function updateDepth() {

        const depth = axis === "y"
            ? rotor.offsetWidth / 2
            : rotor.offsetHeight / 2;

        rotor.style.setProperty("--depth", `${depth}px`);

        gsap.set(rotor, {
            z: -depth,
            force3D: true
        });
    }

    updateDepth();

    // Recalculate when the text size changes

    const observer = new ResizeObserver(updateDepth);
    observer.observe(rotor);

    // Choose the rotation axis

    const rotation = axis === "y"
        ? "rotationY"
        : "rotationX";

    // Animate each face

    const timeline = gsap.timeline({
        repeat: -1
    });

    for (let i = 1; i <= 4; i++) {

        timeline.to(rotor, {
            [rotation]: direction * 90 * i,
            duration: 1.5,
            ease: "power2.inOut",
            force3D: true
        }, "+=1.0");

    }
}


// Initialize after fonts have loaded

document.fonts.ready.then(() => {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    createTextPrism(".role .graphic", "y", 1);

    createTextPrism(".role .web", "x", -1);

    createTextPrism(".role .uiux", "y", -1);

});