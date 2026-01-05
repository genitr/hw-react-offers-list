import React from 'react';
import "./TextTruncate.css"

interface TextTruncateProps {
    text: string | undefined;
    maxLength: number;
    className?: string;
}

export const TextTruncate: React.FC<TextTruncateProps> = ({ 
    text, 
    maxLength, 
    className 
}) => {
    if (!text) return null;
    
    const displayText = text.length > maxLength 
        ? `${text.substring(0, maxLength)}…`
        : text;
    
    return (
        <h3 className={className} title={text.length > maxLength ? text : undefined}>
            {displayText}
        </h3>
    );
};