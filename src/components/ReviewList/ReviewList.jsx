import ReviewCard from "../ReviewCard/ReviewCard";
import "./ReviewList.css";

const ReviewList = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return <p>No reviews yet.</p>;
  }

  return (
    <div className="review-list">
      <h3>Customer Reviews:</h3>

      {reviews.map((review, index) => (
        <ReviewCard key={index} review={review} />
      ))}
    </div>
  );
};

export default ReviewList;
