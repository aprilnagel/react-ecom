import "./ProductDetailCard.css"
import AddToCart from "../AddToCart"
import RatingStars from "../RatingStars"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartEmpty } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";
import "./ProductDetailCard.css";

const ProductDetailCard = ({ product, toggleFavorite, isFavorited }) => {
  // potentially add a carousel
  return (
    <div className="container">
      <img src={product.thumbnail} alt={product.title} />
      <div className="info-box">
        <h2>{product.title}</h2>
        <h4>{product.brand}</h4>
        <hr />
        <p>Price: ${product.price}</p>
        <RatingStars rating={product.rating} />
        <FontAwesomeIcon onClick={() => toggleFavorite(product.id)} icon={isFavorited ? faHeartSolid : faHeartEmpty} size="2x" style={{ color: isFavorited ? 'lightcoral' : 'gray', cursor: 'pointer' }} />
        <p>Stock: {product.stock}</p>
        <p>Description:</p>
        <p>{product.description}</p>
        <AddToCart product={product} />
      </div>
    </div>
  )
}

export default ProductDetailCard