"use client";
import { useRef } from "react";
import { useInView, motion } from "motion/react";
import { CustomButton } from "@/components/CustomButton";

export const About = () => {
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
            id="about"
            ref={ref}
            className="container mx-auto flex flex-col justify-center px-10 py-30 gap-20"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            <motion.div
                className="py-5 border-b border-[#999]"
                variants={itemVariants}
            >
                <h1 className="text-[#F2F2F2] text-6xl font-bold">About</h1>
            </motion.div>
            <div className="flex justify-center items-start gap-5">
                <motion.div
                    className="w-1/2 flex flex-col justify-between items-start self-stretch flex-[1_0_0] text-[#999]"
                    variants={itemVariants}
                >
                    <p className="text-[2rem] font-normal">
                        Over the years, I have worked on customer-facing products with a strong focus on excellent user experience and accessibility
                    </p>
                    <CustomButton text="See Resume" href="https://drive.google.com/file/d/1-0gAjMUHFwGZSOOvQnpXHMhez2LeO94a/view?usp=sharing" target="_blank" />
                </motion.div>
                <motion.div
                    className="w-1/2 flex-[1_0_0] text-[#D9D9D9]"
                    variants={itemVariants}
                >
                    <p className="text-xl font-normal">
                        I&apos;m a frontend developer passionate about crafting sleek, responsive web applications. My journey began at 17 in India, building projects with HTML, CSS, and JavaScript. <br /> <br /> I&apos;m currently mastering Tailwind CSS to create modern, customizable UIs, driven by hands-on experience and a love for optimization.I&apos;m a frontend developer passionate about crafting sleek, responsive web applications. My journey began at 17 in India, building projects with HTML, CSS, and JavaScript.
                    </p>
                </motion.div>
            </div>
        </motion.section>
    );
};