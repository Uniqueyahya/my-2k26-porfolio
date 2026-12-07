'use client';

import { useEffect } from 'react';

export function useScrollReveal() {
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');

        // Immediately reveal any element that is already in view on load
        elements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('revealed');
            }
        });

        if (!('IntersectionObserver' in window)) {
            // Fallback for environments without IntersectionObserver
            elements.forEach((el) => el.classList.add('revealed'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.05,
                rootMargin: '0px 0px 50px 0px',
            }
        );

        elements.forEach((el) => {
            if (!el.classList.contains('revealed')) {
                observer.observe(el);
            }
        });

        // Safety fallback: ensure all text is visible on slow hydration/Vercel
        const safetyTimer = setTimeout(() => {
            elements.forEach((el) => el.classList.add('revealed'));
        }, 1200);

        return () => {
            clearTimeout(safetyTimer);
            observer.disconnect();
        };
    }, []);
}
