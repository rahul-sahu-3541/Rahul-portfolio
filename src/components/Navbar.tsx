"use client";

import React, { useEffect, useState } from 'react';
import { motion, scale } from "motion/react"
import { LuInstagram, LuLinkedin } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6"

const navLinks = [
    { name: 'Home', href: '#Home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

const socialLinks = [
    { icon: <LuInstagram />, href: 'https://www.instagram.com/rahul_sahu_dev/', label: 'Instagram' },
    { icon: <LuLinkedin />, href: 'https://www.linkedin.com/in/rahul-sahu-769b621b4/', label: 'LinkedIn' },
    { icon: <FaXTwitter />, href: 'https://twitter.com/RahulSahuDev', label: 'Twitter' },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <motion.nav
            initial={{ y: -50 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 z-50 w-full duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md shadow-md' : 'bg-transparent'}`}
        >
            <div className='container mx-auto px-20 flex justify-between items-center h-16'>
                <div className='text-lg font-bold'>Rahul Sahu</div>
                <div className='flex space-x-8'>
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            className='text-lg hover:text-green-hover transition-colors duration-300'
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            [ {link.name} ]
                        </motion.a>
                    ))}
                </div>
                <div className='flex flex-wrap gap-4'>
                    {socialLinks.map(({ icon, href, label }) => (
                        <motion.a
                            key={label}
                            href={href}
                            className='flex h-8 w-8 items-center justify-center rounded-xl bg-secondary text-muted-foreground transition-colors duration-300 hover:bg-green-hover/20 hover:text-foreground'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label={label}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {icon}
                        </motion.a>
                    ))}
                </div>
            </div>
        </motion.nav>
    );
};