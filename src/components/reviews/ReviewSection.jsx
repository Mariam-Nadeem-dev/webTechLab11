
import ReviewCard from "./ReviewCard";
import StarRating from "../../practice/StarRating";
import { reviews } from "../data/reviews";

function ReviewSection() {
  const totalRating = reviews.reduce(
    (total, review) => total + review.rating,
    0
  );

  const averageRating =
    reviews.length > 0
      ? (totalRating / reviews.length).toFixed(1)
      : "0.0";

  return (
    <>
      <section className="review-section" id="reviews">
        <div className="reviews-heading">
          <span>LOVE FROM OUR CUSTOMERS</span>
          <h2>Sweet Words, Happy Hearts</h2>

          {reviews.length > 0 && (
            <div className="average-rating">
              <strong>★ {averageRating}</strong>
              <span>
                Based on {reviews.length} customer reviews
              </span>
            </div>
          )}
        </div>

        <div className="reviews-row">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <ReviewCard
                key={review.id}
                name={review.name}
                comment={review.comment}
                rating={review.rating}
              />
            ))
          ) : (
            <p>No reviews available yet.</p>
          )}
        </div>
      </section>

      <StarRating />
    </>
  );
}

export default ReviewSection;
