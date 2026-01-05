import "./Listing.css"
import React from 'react';
import { PriceDisplay } from '../PriceDisplay/PriceDisplay';
import { TextTruncate } from '../TextTruncate/TextTruncate';
import { StockBadge } from '../StockBadge/StockBadge'

interface MainImage {
    url_570xN?: string;
    listing_image_id?: number;
}

interface Offer {
    listing_id: number;
    url?: string;
    MainImage?: MainImage | null;
    title?: string;
    currency_code?: string;
    price?: string;
    quantity?: number;
}

interface ListingProps {
    items?: Offer[];
    emptyMessage?: string; // Сообщение при пустом списке
}

export const Listing: React.FC<ListingProps> = ({
    items = [],
    emptyMessage = "No items found"
}) => {

    // Фильтруем только элементы с изображениями
    const validItems = items.filter(offer =>
        offer.MainImage?.url_570xN
    );

    if (validItems.length === 0) {
        return (
            <div className="container empty-container">
                <p className="empty-message">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <>
            {validItems.map((offer: Offer) => {
                return (
                    <div className="product-card" key={offer.listing_id} >
                        <img className="product-image"
                            src={offer.MainImage!.url_570xN}
                            alt={offer.title || "Product image"}
                        />
                        <div className="product-info">
                            <TextTruncate 
                                text={offer.title} 
                                 maxLength={50} 
                                className="product-title"
                            />
                            <div className="price-container">
                                <PriceDisplay
                                    price={offer.price}
                                    currencyCode={offer.currency_code}
                                />
                                <StockBadge quantity={offer.quantity || 0} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </>
    )
}