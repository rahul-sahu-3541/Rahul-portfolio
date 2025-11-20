"use client";
import Link from "next/link";

interface CustomButtonProps {
    link: string;
    text: string;
    icon?: React.ReactNode;
}

export const ContactInfo = ({ link, text, icon }: CustomButtonProps) => {
    return (
        <div className="flex items-center justify-start gap-5">
            <div>
                {icon}
            </div>
            <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-2 pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-[calc(100%-1rem)] after:bg-current after:transition-all after:duration-500 hover:after:w-full"
            >
                <span>{text}</span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 23 23"
                    fill="none"
                    className="w-3 opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500"
                >
                    <path
                        d="M4.5 0V2.25H18.6637L0 20.9137L1.58625 22.5L20.25 3.83625V18H22.5V0H4.5Z"
                        fill="#B6B09F"
                    />
                </svg>
            </Link>
        </div>

    );
};