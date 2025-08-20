import React from 'react';

const Button = ({ children, fullWidth, variant = 'primary', ...props }) => {
    const baseClasses = "px-4 py-2 font-semibold rounded-lg transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";
    const widthClass = fullWidth ? "w-full" : "";
    
    const variants = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500 disabled:bg-indigo-400",
        secondary: "bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500"
    };

    const variantClass = variants[variant];
    
    return (
        <button className={`${baseClasses} ${widthClass} ${variantClass}`} {...props}>
            {children}
        </button>
    );
};

export default Button;