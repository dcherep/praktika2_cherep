import { useState } from "react";

interface StarRatingProps {
    initialRating?: number;
    onRate?: (rating: number) => void;
    readonly?: boolean;
}

export const StarRating = ({ initialRating = 0, onRate, readonly = false }: StarRatingProps) => {
    const [rating, setRating] = useState(initialRating);
    const [hover, setHover] = useState(0);

    const handleClick = (value: number) => {
        if (readonly) return;
        setRating(value);
        if (onRate) onRate(value);
    };

    const handleMouseEnter = (value: number) => {
        if (!readonly) setHover(value);
    };

    const handleMouseLeave = () => {
        if (!readonly) setHover(0);
    };

    return (
        <div style={{ display: "flex", gap: "6px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
                <span
                    key={star}
                    onClick={() => handleClick(star)}
                    onMouseEnter={() => handleMouseEnter(star)}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        fontSize: "32px",
                        cursor: readonly ? "default" : "pointer",
                        color: star <= (hover || rating) ? "#f5b342" : "#ddd",
                        transition: "0.2s",
                        userSelect: "none",
                    }}
                >
                    ★
                </span>
            ))}
            {!readonly && (
                <span style={{ fontSize: "16px", color: "#666", marginLeft: "8px", lineHeight: "32px" }}>
                    {rating > 0 ? `${rating}/5` : ""}
                </span>
            )}
        </div>
    );
};