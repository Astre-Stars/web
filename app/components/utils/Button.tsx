import type {ReactNode} from "react";

interface ButtonProps {
    children: ReactNode;
    className?: string;
    href?: string;
}

export function Button({ children, className = "", href = "https://t.me/astrodreamw" }: ButtonProps) {
    return (
        <a
            href={href}
            className={`
                text-blue-400 flex items-center
                justify-center mt-8 border-blue-400 border
                w-64 h-10 rounded-xl hover:bg-blue-500
                hover:text-black transition-all
                ${className}
            `}
        >
            {children}
        </a>
    );
}