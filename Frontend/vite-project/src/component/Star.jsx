import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const Star = ({ maxStars = 5, onRate }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div 
      className="flex gap-2"
      onMouseLeave={() => setHover(0)} // Mouse hatane par hover reset karega
    >
      {[...Array(maxStars)].map((_, index) => {
        const currentStar = index + 1;
        const isFilled = currentStar <= (hover || rating);

        return (
          <span
            key={currentStar}
            onClick={() => {
              setRating(currentStar);
              if (onRate) onRate(currentStar); // Safely call onRate
            }}
            onMouseEnter={() => setHover(currentStar)}
            className="cursor-pointer transition-transform hover:scale-110" // Chota sa animation
          >
            <FaStar
              className={`text-2xl transition-colors duration-200 ${
                isFilled ? "text-yellow-400" : "text-gray-300"
              }`}
            />
          </span>
        );
      })}
    </div>
  );
};

export default Star;