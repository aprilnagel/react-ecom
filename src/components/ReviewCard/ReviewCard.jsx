import "./ReviewCard.css";
import { FaStar, FaRegStar } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const renderStars = (rating) => {
    return (
      <div className="review-stars">
        {[1, 2, 3, 4, 5].map((num) =>
          num <= rating ? (
            <FaStar key={num} className="star filled" />
          ) : (
            <FaRegStar key={num} className="star empty" />
          )
        )}
      </div>
    );
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <h4>{review.reviewerName}</h4>
        {renderStars(review.rating)}
      </div>

      <p className="review-comment">{review.comment}</p>
      <small className="review-date">{review.date}</small>
    </div>
  );
};

export default ReviewCard;
