import ReactStars from "react-stars";
import React from "react";

const RatingStars = ({rating}) => {
  return (
    <ReactStars
      count={5}
      size={36}
      value={rating}
      edit={false}
      color2={"#43a8b1"}
      color1={"#dadada"}
    />
  );
};

export default RatingStars;
