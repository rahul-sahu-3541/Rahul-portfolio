"use client";
import { useRef } from "react";
import { useInView, motion } from "motion/react";
import { ProjectCard } from "./ProjectCard";

const projectList = [
    {
        imageSrc: "/project1.png",
        altText: "Project 1 Image",
        buttonText: "CodeNest - a place where your code “lives” and grows.",
        projectLink: "https://codenest.example.com"
    },
    {
        imageSrc: "/project2.png",
        altText: "Project 2 Image",
        buttonText: "DevFlow - represents smooth, reproductive development.",
        projectLink: "https://project2.example.com"
    },
    {
        imageSrc: "/project3.png",
        altText: "Project 3 Image",
        buttonText: "BitForge - where ideas are forged into reality.",
        projectLink: "https://project3.example.com"
    }
];

export const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const
            }
        }
    };

    return (
        <motion.section
            id="projects"
            ref={ref}
            className="container mx-auto flex flex-col justify-center px-10 py-30 gap-20"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            <motion.div
                className="py-5 border-b border-[#999]"
                variants={itemVariants}>
                <h1 className="text-[#F2F2F2] text-6xl font-bold">Projects</h1>
            </motion.div>
            <div className="flex items-center justify-center gap-5 self-stretch overflow-x-auto">
                {projectList.map((project, index) => (
                    <ProjectCard
                        key={index}
                        imageSrc={project.imageSrc}
                        altText={project.altText}
                        buttonText={project.buttonText}
                        projectLink={project.projectLink}
                        variants={itemVariants}
                    />
                ))}
            </div>
        </motion.section>
    );
};