import "./ProductCard.css";
import AddToCart from "../AddToCart";
import { useNavigate } from "react-router-dom";
import RatingStars from "../RatingStars";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartEmpty } from "@fortawesome/free-regular-svg-icons"
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons"

const ProductCard = ({ product, toggleFavorite, isFavorited }) => {
  const navigate = useNavigate();

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <h4>{product.brand}</h4>

      <button className="favorite-button"
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(product.id);
        }}
      >
        <FontAwesomeIcon
          icon={isFavorited ? faHeartSolid : faHeartEmpty}
          size="2x"
          style={{ color: isFavorited ? 'lightcoral' : 'gray' }}
        />
      </button>

      <RatingStars rating={product.rating} />
      <p>
        Price: ${product.price}
      </p>

      <AddToCart product={product} />
    </div>
  );
};

export default ProductCard;
