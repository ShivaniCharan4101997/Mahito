import React from "react";
import { navLinks } from "../../Constants/index.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Navbar() {
    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: ".nav", // ✅ use the class .nav, not 'nav' tag (since you're rendering <div className="nav">)
                start: "bottom top",
            },
        });

        navTween.fromTo(
            ".nav",
            { backgroundColor: "transparent" },
            {
                backgroundColor: "#00000050",
                backdropFilter: "blur(10px)", // ✅ corrected property (was backgroundFilter)
                duration: 1,
                ease: "power1.inOut",
            }
        );
    });

    return (
        <nav className="nav">
            <div className="flex items-center justify-between container mx-auto py-5 px-5 lg:px-0">
                <a href="#home" className="flex items-center gap-2">
                    <img src="/images/logo.png" alt="logo" className="w-10 h-10" />
                    <p className="font-modern-negra text-3xl text-yellow">Velvet Pour</p>
                </a>

                <ul className="flex items-center gap-7 lg:gap-12">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a href={link.href} className="hover:text-yellow transition-colors">
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
