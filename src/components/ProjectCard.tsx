"use client";
import Image from "next/image";
import { motion } from "motion/react";
import type { Variants } from "motion";

interface ProjectCardProps {
    imageSrc: string;
    altText: string;
    buttonText: string;
    projectLink?: string;
    variants?: Variants;
}

export const ProjectCard = ({ imageSrc, altText, buttonText, projectLink, variants }: ProjectCardProps) => {
    return (
        <motion.div
            className="group relative overflow-hidden"
            variants={variants}
        >
            <Image
                src={imageSrc}
                alt={altText}
                width={400}
                height={300}
            />
            <button
                className="absolute bottom-[-100%] left-0 w-full flex justify-between items-center px-3 py-5 bg-[#D9D9D9] text-[#222] group-hover:bottom-0 hover:bg-[#999] transition-all duration-700"
                onClick={() => window.open(projectLink, "_blank")}
                disabled={!projectLink}
            >
                <span className="text-start">{buttonText}</span>
                <span className="px-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 38 38" fill="none">
                        <path d="M7.5 0V3.75H31.1063L0 34.8563L2.64375 37.5L33.75 6.39375V30H37.5V0H7.5Z" fill="#222222" />
                    </svg>
                </span>
            </button>
        </motion.div>
    );
};