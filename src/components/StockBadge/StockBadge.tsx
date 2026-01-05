import React from 'react';
import "./StockBadge.css"

interface StockBadgeProps {
    quantity: number;
}

export const StockBadge: React.FC<StockBadgeProps> = ({ quantity }) => {

    let stockClass = 'stock-high';
    let stockText = `${quantity} left`;

    if (quantity <= 10) {
        stockClass = 'stock-low';
        stockText = `${quantity} left`;
    } else if (quantity <= 20) {
        stockClass = 'stock-medium';
        stockText = `${quantity} left`;
    } else if (quantity > 99) {
        stockText = '99+ left';
    }

    return (
        <span className={`stock-badge ${stockClass}`}>
            {stockText}
        </span>
    );
};