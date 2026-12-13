
import { useState } from "react";

function StarRating() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const displayedRating = hoverRating || rating;

  return (
    <section className="customer-rating" id="rate-us">
      <span className="rating-eyebrow">YOUR FEEDBACK MATTERS</span>

      <h3>How was your Bake Box experience?</h3>

      <p>Tap a star to share your rating.</p>

      <div
        className="rating-stars"
        role="group"
        aria-label="Choose a rating from 1 to 5"
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            className={
              star <= displayedRating
                ? "rating-star active"
                : "rating-star"
            }
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            aria-pressed={rating === star}
          >
            ★
          </button>
        ))}
      </div>

      <p className="rating-feedback" aria-live="polite">
        {rating === 0
          ? "Your feedback helps us improve."
          : `Thank you! You selected ${rating} out of 5 stars.`}
      </p>

      {rating > 0 && (
        <button
          type="button"
          className="rating-reset"
          onClick={() => setRating(0)}
        >
          Change rating
        </button>
      )}
    </section>
  );
}

export default StarRating;
