gsap.registerPlugin(Flip, ScrollTrigger);

let fipCtx;

function createAnimation() {

    // reset the previous animation when resizing
    if (flipCtx) {
        flipCtx.revert();
    }

    flipCtx = gsap.context(() => {

        const titleWords = gsap.utils.toArray(".title span");
        const heroWords = gsap.utils.toArray(".hero-title span");
    }

    // calculate the starting positions

    const startPositions = titleWords.map((word, i) => {
        return Flip.fit(word, heroWords[i], {
            scale: true,
            getVars: true
        });
    });

    // create a scroll-controlled timeline

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#intro",
            start: "top top",
            end: () => "+=" + window.innerHeight * 0.65,
            scrub: true
        }
    });

    // move each word from the center to the header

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

    // fade in the navigation bar background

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

    // fade in the navigation links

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
    )
}