"use client";

import { useEffect, useState } from "react";

const FADE_DURATION = 300;
const DISMISS_DELAY = 700;
const LOAD_TIMEOUT = 6500;

export default function PageLoader() {
    const [isVisible, setIsVisible] = useState(true);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        let isMounted = true;
        let dismissTimer: ReturnType<typeof setTimeout>;
        let hideTimer: ReturnType<typeof setTimeout>;

        const hideLoader = () => {
            if (!isMounted) return;
            setIsFading(true);
            hideTimer = setTimeout(() => {
                if (isMounted) setIsVisible(false);
            }, FADE_DURATION);
        };

        const scheduleDismiss = () => {
            clearTimeout(dismissTimer);
            clearTimeout(hideTimer);
            dismissTimer = setTimeout(hideLoader, DISMISS_DELAY);
        };

        const onWindowLoad = () => scheduleDismiss();

        if (document.readyState === "complete") {
            scheduleDismiss();
        } else {
            window.addEventListener("load", onWindowLoad, { once: true });
        }

        const safetyTimer = setTimeout(hideLoader, LOAD_TIMEOUT);

        return () => {
            isMounted = false;
            clearTimeout(dismissTimer);
            clearTimeout(hideTimer);
            clearTimeout(safetyTimer);
            window.removeEventListener("load", onWindowLoad);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            aria-busy={!isFading}
            aria-label="Brewing your experience"
            role="status"
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#190D06] px-6 text-white transition-opacity duration-300 ease-out ${
                isFading ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
        >
            <div className="flex flex-col items-center gap-6">
                <svg
                    aria-hidden="true"
                    className="coffee-loader-icon h-16 w-16 text-[#d8a477]"
                    viewBox="0 0 64 64"
                    fill="none"
                >
                    <path
                        className="coffee-loader-steam"
                        d="M22 17c-4-4 4-6 0-10m11 10c-4-4 4-6 0-10m11 10c-4-4 4-6 0-10"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                    />
                    <path
                        d="M12 25h34v18a9 9 0 0 1-9 9H21a9 9 0 0 1-9-9V25Z"
                        stroke="currentColor"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                    />
                    <path
                        d="M46 30h3a7 7 0 0 1 0 14h-4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                    />
                    <path
                        d="M8 56h45"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                    />
                </svg>

                <p className="text-xs font-medium tracking-[0.16em] text-white/75 sm:text-sm">
                    Brewing your experience
                </p>
            </div>
        </div>
    );
}
