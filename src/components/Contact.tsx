"use client";
import { ContactInfo } from "./ContactInfo";
import { useForm } from 'react-hook-form';
import { useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, ContactFormData } from '../lib/formValidations';
import { AnimatePresence, motion, useInView } from "motion/react";

const contactInfo = [
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M3.6 2.4H32.4V0H3.6V2.4ZM33.6 3.6V32.4H36V3.6H33.6ZM32.4 33.6H3.6V36H32.4V33.6ZM2.4 32.4V3.6H0V32.4H2.4ZM3.6 33.6C3.28174 33.6 2.97652 33.4736 2.75147 33.2485C2.52643 33.0235 2.4 32.7183 2.4 32.4H0C0 33.3548 0.379285 34.2705 1.05442 34.9456C1.72955 35.6207 2.64522 36 3.6 36V33.6ZM33.6 32.4C33.6 32.7183 33.4736 33.0235 33.2485 33.2485C33.0235 33.4736 32.7183 33.6 32.4 33.6V36C33.3548 36 34.2705 35.6207 34.9456 34.9456C35.6207 34.2705 36 33.3548 36 32.4H33.6ZM32.4 2.4C32.7183 2.4 33.0235 2.52643 33.2485 2.75147C33.4736 2.97652 33.6 3.28174 33.6 3.6H36C36 2.64522 35.6207 1.72955 34.9456 1.05442C34.2705 0.379285 33.3548 0 32.4 0V2.4ZM3.6 0C2.64522 0 1.72955 0.379285 1.05442 1.05442C0.379285 1.72955 0 2.64522 0 3.6H2.4C2.4 3.28174 2.52643 2.97652 2.75147 2.75147C2.97652 2.52643 3.28174 2.4 3.6 2.4V0ZM18 28.8C18.2 28.8 18.3984 28.7928 18.5952 28.7784L18.4272 26.3856C18.285 26.3946 18.1425 26.3994 18 26.4V28.8ZM16.0248 28.5648C16.66 28.7216 17.3184 28.8 18 28.8V26.4C17.512 26.4 17.0408 26.344 16.5864 26.232L16.0248 28.5648ZM16.5864 26.232C14.2608 25.6728 12.0264 24.084 9.4584 22.4256C7.0176 20.8488 4.2504 19.2 1.2 19.2V21.6C3.4512 21.6 5.6592 22.8288 8.1576 24.4416C10.5264 25.9728 13.1952 27.8808 16.0248 28.5648L16.5864 26.232ZM18.5952 28.7784C21.9216 28.5456 25.0752 26.5536 27.8712 24.8616C30.8232 23.0784 33.4128 21.6 36 21.6V19.2C32.6232 19.2 29.4432 21.1056 26.628 22.8072C23.6592 24.6048 21.0504 26.2008 18.4272 26.3832L18.5952 28.7784Z" fill="#D9D9D9" />
        </svg>,
        text: '123-456-7890',
        href: 'mailto:rahulsahuiitb@gmail.com',
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M11.0613 0.93335H5.73335C4.46031 0.93335 3.23941 1.43906 2.33924 2.33924C1.43906 3.23941 0.93335 4.46031 0.93335 5.73335V10.5333C0.93335 23.7885 11.6781 34.5333 24.9333 34.5333H29.7333C31.0064 34.5333 32.2273 34.0276 33.1275 33.1275C34.0276 32.2273 34.5333 31.0064 34.5333 29.7333V26.4165C34.5331 25.971 34.4088 25.5342 34.1744 25.1553C33.94 24.7763 33.6047 24.4701 33.2061 24.2709L27.4077 21.3717C27.1002 21.2179 26.7632 21.132 26.4196 21.1197C26.0759 21.1075 25.7337 21.1692 25.416 21.3008C25.0983 21.4323 24.8125 21.6306 24.5781 21.8822C24.3437 22.1337 24.1661 22.4327 24.0573 22.7589L23.3445 24.9021C23.1208 25.5736 22.6595 26.1402 22.0474 26.4955C21.4354 26.8508 20.7146 26.9704 20.0205 26.8317C17.2116 26.2686 14.632 24.8871 12.6064 22.8611C10.5809 20.8351 9.19989 18.2552 8.63735 15.4461C8.49869 14.7521 8.61825 14.0313 8.97357 13.4193C9.32889 12.8072 9.89551 12.3459 10.5669 12.1221L13.2261 11.2341C13.7992 11.043 14.2791 10.6428 14.57 10.1134C14.861 9.584 14.9416 8.96436 14.7957 8.37815L13.3893 2.75015C13.2593 2.23116 12.9596 1.77049 12.5378 1.44132C12.1161 1.11215 11.5964 0.933364 11.0613 0.93335Z" stroke="#D9D9D9" strokeWidth="1.86667" />
        </svg>,
        text: '+91-7587199354',
        href: 'tel:7587199354',
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M10.5333 14.1333V26.1333M24.9333 26.1333V20.1333C24.9333 18.8603 24.4276 17.6394 23.5275 16.7392C22.6273 15.8391 21.4064 15.3333 20.1333 15.3333C18.8603 15.3333 17.6394 15.8391 16.7392 16.7392C15.8391 17.6394 15.3333 18.8603 15.3333 20.1333V26.1333V14.1333M9.33335 10.5333H11.7333M3.33335 0.93335H32.1333C32.7699 0.93335 33.3803 1.18621 33.8304 1.63629C34.2805 2.08638 34.5333 2.69683 34.5333 3.33335V32.1333C34.5333 32.7699 34.2805 33.3803 33.8304 33.8304C33.3803 34.2805 32.7699 34.5333 32.1333 34.5333H3.33335C2.69683 34.5333 2.08638 34.2805 1.63629 33.8304C1.18621 33.3803 0.93335 32.7699 0.93335 32.1333V3.33335C0.93335 2.69683 1.18621 2.08638 1.63629 1.63629C2.08638 1.18621 2.69683 0.93335 3.33335 0.93335Z" stroke="#D9D9D9" strokeWidth="1.86667" />
        </svg>,
        text: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rahul-sahu-b85817161/',

    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M26.1333 8.13335H28.5333M10.5333 0.93335H24.9333C27.4794 0.93335 29.9212 1.94478 31.7216 3.74512C33.5219 5.54547 34.5333 7.98727 34.5333 10.5333V24.9333C34.5333 27.4794 33.5219 29.9212 31.7216 31.7216C29.9212 33.5219 27.4794 34.5333 24.9333 34.5333H10.5333C7.98727 34.5333 5.54547 33.5219 3.74512 31.7216C1.94478 29.9212 0.93335 27.4794 0.93335 24.9333V10.5333C0.93335 7.98727 1.94478 5.54547 3.74512 3.74512C5.54547 1.94478 7.98727 0.93335 10.5333 0.93335ZM17.7333 24.9333C15.8238 24.9333 13.9924 24.1748 12.6422 22.8245C11.2919 21.4743 10.5333 19.6429 10.5333 17.7333C10.5333 15.8238 11.2919 13.9924 12.6422 12.6422C13.9924 11.2919 15.8238 10.5333 17.7333 10.5333C19.6429 10.5333 21.4743 11.2919 22.8245 12.6422C24.1748 13.9924 24.9333 15.8238 24.9333 17.7333C24.9333 19.6429 24.1748 21.4743 22.8245 22.8245C21.4743 24.1748 19.6429 24.9333 17.7333 24.9333Z" stroke="#D9D9D9" strokeWidth="1.86667" />
        </svg>,
        text: 'Instagram',
        href: 'https://www.instagram.com/_.rahulsahu._/',
    },
    // {
    //     icon: <svg>...</svg>,
    //     text: 'X',
    //     href: 'https://x.com/rahul_sahu1/',
    // }
];

const defaultFormValues: ContactFormData = {
    name: '',
    email: '',
    message: '',
};

export const Contact = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitSuccessful },
        reset
    } = useForm<ContactFormData>({
        defaultValues: defaultFormValues,
        resolver: zodResolver(contactFormSchema),
        mode: 'onTouched'
    });

    const contactFormRef = useRef<HTMLDivElement | null>(null);
    const [result, setResult] = useState<string>("");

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

    const onSubmit = async (data: ContactFormData) => {
        const payload = {
            ...data,
            access_key: "f8f38cf7-759a-40de-bc65-733ec664ade7"
        };
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const resData = await response.json();
            if (resData.success) {
                setResult("✅ Message sent successfully!");
                setTimeout(() => {
                    setResult("")
                }, 3000)
                reset();
            } else {
                setResult("❌ Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setResult("⚠️ Network error. Try again later.");
        }
    };

    const onInvalid = () => {
        const el = contactFormRef.current;
        if (!el) return;
        el.classList.add('animate-shake');
        setTimeout(() => {
            el.classList.remove('animate-shake');
        }, 500);
    };

    return (
        <motion.section
            id="contact"
            className="container mx-auto flex flex-col justify-center px-10 py-30 gap-20"
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            <motion.div variants={itemVariants} className="py-5 border-b border-[#999]">
                <h1 className="text-[#F2F2F2] text-6xl font-bold">Let&apos;s Talk</h1>
            </motion.div>
            <div className="flex items-center justify-center gap-5 self-stretch">
                <motion.div ref={contactFormRef} variants={itemVariants} className="w-1/2 p-5 border-2 border-[#999] self-stretch">
                    <form className="flex flex-col gap-5 text-[#D9D9D9]" onSubmit={handleSubmit(onSubmit, onInvalid)}>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-xl font-normal">Name</label>
                            <input {...register('name')} type="text" id="name" placeholder="Your Name" className={`p-2 border border-[#999] bg-transparent text-[#F2F2F2] ${errors.name ? 'border-red-500' : ''}`} />
                            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-xl font-normal">Email</label>
                            <input {...register('email')} type="email" id="email" placeholder="Your Email" className={`p-2 border border-[#999] bg-transparent text-[#F2F2F2] ${errors.email ? 'border-red-500' : ''}`} />
                            {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-xl font-normal">Message</label>
                            <textarea {...register('message')} id="message" placeholder="Your Message" className={`p-2 border border-[#999] bg-transparent text-[#F2F2F2] ${errors.message ? 'border-red-500' : ''}`} rows={3}></textarea>
                            {errors.message && <span className="text-red-500 text-sm">{errors.message.message}</span>}
                        </div>
                        <div className="relative w-full h-11 mt-5 bg-[#B6B09F] text-[#222] text-xl font-normal">
                            <button
                                type="submit"
                                className="cursor-pointer absolute -top-0.5 left-0.5 w-full px-5 py-2 bg-[#D9D9D9] shadow-[-4px_4px_2px_0_rgba(0,0,0,0.25)]
                                        active:translate-y-0.5 active:-translate-x-0.5 active:bg-[#B6B09F] transition-all duration-300"
                            >
                                {isSubmitting ? "Sending..." : "Send"} ⭐️
                            </button>
                        </div>
                    </form>
                    <AnimatePresence>
                        {result &&
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className={`p-3 text-center text-sm ${isSubmitSuccessful ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'}`}
                            >
                                {result}
                            </motion.div>
                        }
                    </AnimatePresence>
                </motion.div>
                <div className="w-1/2 flex flex-col items-start justify-between self-stretch gap-30.5 text-[#D9D9D9]">
                    <motion.p variants={itemVariants} className="text-xl font-normal">
                        <strong>Hello</strong> 👋 <br />I&apos;m always open to new opportunities and collaborative projects. For all enquiries, please get in touch.
                    </motion.p>
                    <motion.div variants={itemVariants} className="flex flex-col items-start gap-10">
                        {contactInfo.map((info, index) => (
                            <ContactInfo
                                key={index}
                                link={info.href}
                                text={info.text}
                                icon={info.icon}
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};