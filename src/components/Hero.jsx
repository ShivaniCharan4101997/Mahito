import React from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

const Hero = () => {
    useGSAP(() => {
        // Split the title into words and characters
        const heroSplit = new SplitText(".title", { type: "words, chars" });

        // Split the paragraph into lines
        const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

        // Animate each character in the title
        gsap.from(heroSplit.chars, {
            y: 100,
            opacity: 0,
            stagger: 0.03,
            duration: 1.2,
            ease: "expo.out",
        });

        // Animate each line in subtitle
        gsap.from(paragraphSplit.lines, {
            y: 60,
            opacity: 0,
            stagger: 0.15,
            duration: 1,
            ease: "power2.out",
            delay: 0.4,
        });

        // ScrollTrigger parallax effect for the leaves
        gsap.timeline({
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        })
            .to(".right-leaf", { y: 100, ease: "none" }, 0)
            .to(".left-leaf", { y: -100, ease: "none" }, 0);
    }, []);

    return (
        <section id="hero" className="noisy relative overflow-hidden">
            <h1 className="title">Mahito</h1>

            <img
                src="../../public/images/hero-left-leaf.png"
                alt="left leaf"
                className="left-leaf absolute top-0 left-0"
            />
            <img
                src="../../public/images/hero-right-leaf.png"
                alt="right leaf"
                className="right-leaf absolute top-60 right-0"
            />

            <div className="body">
                <div className="content text-center mt-10">
                    <div className="space-y-5 hidden md:block">
                        <p className="content-para text-lg">Cool. Crisp. Classic</p>
                        <div className="subtitle text-3xl font-semibold leading-snug">
                            Sip the Spirit <br /> of Summer
                        </div>
                    </div>

                    <div className="view-cocktails mt-10">
                        <p className="subtitle max-w-xl mx-auto text-gray-200">
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            Excepturi iste nobis nulla numquam totam! Accusantium amet animi
                            illo magnam reiciendis?
                        </p>
                        <a
                            href="#cocktail"
                            className="inline-block mt-4 underline hover:text-red-600"
                        >
                            View Cocktail
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
