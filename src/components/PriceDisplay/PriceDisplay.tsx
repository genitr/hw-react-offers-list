import React from 'react';
import "./PriceDisplay.css"

interface PriceDisplayProps {
    price: string | undefined;
    currencyCode: string | undefined;
    className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({ 
    price, 
    currencyCode, 
    className = '' 
}) => {
    const formatPrice = (): string => {
        if (!price || !currencyCode) {
            return 'Price not available';
        }
        
        const numericPrice = parseFloat(price);
        
        if (isNaN(numericPrice)) {
            return 'Invalid price';
        }
        
        switch (currencyCode.toUpperCase()) {
            case 'USD':
                return `$${numericPrice.toFixed(2)}`;
            case 'EUR':
                return `€${numericPrice.toFixed(2)}`;
            case 'GBP':
                return `£${numericPrice.toFixed(2)}`;
            default:
                return `${currencyCode.toUpperCase()} ${numericPrice.toFixed(2)}`;
        }
    };
    
    return (
        <span className={`product-price ${className}`}>
            {formatPrice()}
        </span>
    );
};