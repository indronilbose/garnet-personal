"use client";

import { useEffect } from "react";
import AOS from "aos";
export default function AOSInit() {
    useEffect(() => {
        const initAOS = async () => {
            // Only import CSS on non-mobile devices to save bandwidth and reduce blocking
            if (typeof window !== "undefined" && window.innerWidth > 768) {
                // @ts-ignore
                await import("aos/dist/aos.css");
            }

            AOS.init({
                offset: 100,
                duration: 600,
                easing: "ease-in-sine",
                once: true,
                disable: "mobile",
            });
        };

        initAOS();
    }, []);

    return null;
}
