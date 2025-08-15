
import React from 'react';

export const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M8 3.5C8 2.39543 8.89543 1.5 10 1.5H18C19.1046 1.5 20 2.39543 20 3.5V11.5H11.5C9.567 11.5 8 9.933 8 8V3.5Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 8.5C4 7.39543 4.89543 6.5 6 6.5H14C15.1046 6.5 16 7.39543 16 8.5V16.5H7.5C5.567 16.5 4 14.933 4 13V8.5Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12.5 22.5H6C4.89543 22.5 4 21.6046 4 20.5V19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);
