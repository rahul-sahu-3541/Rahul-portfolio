"use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion } from "motion/react"

const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
    // Container variants for staggered animation
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1, // 0.1 second delay between each child
                delayChildren: 0.7, // Start after nav bounce animation
            }
        }
    };

    // Item variants for each navlink
    const itemVariants = {
        hidden: {
            opacity: 0,
            y: -20
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: "easeOut" as const
            }
        }
    };

    // active indicator state: left offset and width in px
    const [activeIndex, setActiveIndex] = useState(0);

    // refs to coordinate manual clicks vs scrollspy updates
    const manualScrollRef = useRef(false);
    const manualTimerRef = useRef<number | null>(null);

    useEffect(() => {
        const hash = window.location.hash || '#hero';
        const idx = navLinks.findIndex(l => l.href === hash);
        if (idx >= 0) setActiveIndex(idx);
    }, []);

    // scrollspy using a stable "closest-to-viewport-center" strategy
    useEffect(() => {
        const sections = navLinks
            .map(l => document.querySelector(l.href) as HTMLElement | null)
            .filter(Boolean) as HTMLElement[];

        if (sections.length === 0) return;

        const getClosestIndex = () => {
            const viewportCenter = window.innerHeight / 2;
            let minDist = Infinity;
            let closest = -1;

            sections.forEach((s, i) => {
                const rect = s.getBoundingClientRect();
                // use element center distance to viewport center for robust choice
                const elemCenter = rect.top + rect.height / 2;
                const dist = Math.abs(elemCenter - viewportCenter);
                if (dist < minDist) {
                    minDist = dist;
                    closest = i;
                }
            });

            return closest;
        };

        // run initially to set correct active on load
        const update = () => {
            // ignore observer callbacks while user-initiated smooth scroll is in progress
            if (manualScrollRef.current) return;
            const idx = getClosestIndex();
            if (idx >= 0) setActiveIndex(idx);
        };

        // IntersectionObserver used only to get efficient callbacks — we compute closest every time
        const io = new IntersectionObserver(() => {
            update();
        }, {
            root: null,
            rootMargin: '0px',
            threshold: [0, 0.25, 0.5, 0.75, 1]
        });

        sections.forEach(s => io.observe(s));
        // also listen to scroll/resize to handle fast scrolls and edge cases
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);

        // initial
        update();

        return () => {
            io.disconnect();
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            if (manualTimerRef.current) {
                window.clearTimeout(manualTimerRef.current);
                manualTimerRef.current = null;
            }
        };
    }, []);

    // handle nav clicks: prevent default, smooth-scroll, set active immediately,
    // and ignore observer updates briefly to avoid race/jitter
    const handleNavClick = (e: React.MouseEvent, idx: number, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href) as HTMLElement | null;
        if (!target) {
            // fallback: navigate normally
            window.location.hash = href;
            setActiveIndex(idx);
            return;
        }

        // lock scrollspy updates for a short duration
        manualScrollRef.current = true;
        if (manualTimerRef.current) {
            window.clearTimeout(manualTimerRef.current);
        }
        manualTimerRef.current = window.setTimeout(() => {
            manualScrollRef.current = false;
            manualTimerRef.current = null;
            // ensure final state after smooth scroll completes
            const hashIdx = navLinks.findIndex(l => l.href === href);
            if (hashIdx >= 0) setActiveIndex(hashIdx);
        }, 800); // duration covers typical smooth-scroll time

        setActiveIndex(idx);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // update hash without jump
        history.replaceState(null, '', href);
    };

    return (
        <motion.nav
            initial={{ transform: 'translateY(-150px)', opacity: 0 }}
            animate={{ transform: 'translateY(0px)', opacity: 1 }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 10,
                mass: 1
            }}
            className={`fixed top-0 z-50 mt-10 mx-auto w-max border rounded-full duration-300 bg-background/80 backdrop-blur-sm shadow-md`}
        >
            <div className='container mx-auto px-10 flex justify-center items-center h-12 text-[#F2F2F2]'>
                <motion.div
                    className='relative'
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <div className='flex gap-20 relative z-10 px-6'>
                        {navLinks.map((link, idx) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                className={`relative text-lg transition-colors duration-[0] px-6 text-[#999999]`}
                                whileHover={{ color: '#F2F2F2' }}
                                whileTap={{ scale: 0.98 }}
                                variants={itemVariants}
                                onClick={(e) => handleNavClick(e, idx, link.href)}
                            >
                                {/* moving rounded indicator using shared layoutId */}
                                {activeIndex === idx && (
                                    <motion.span
                                        layoutId="nav-indicator"
                                        className="absolute left-0 top-1/2 -translate-y-1/2 h-9 w-full rounded-full bg-neutral-700 opacity-70 -z-10"
                                        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                                    />
                                )}

                                <span className='relative z-20'> {link.name} </span>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.nav>
    );
};