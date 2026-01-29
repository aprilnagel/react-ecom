import "./ProductList.css";
import ProductCard from "../ProductCard/ProductCard";

const ProductList = ({products, toggleFavorite, favorites}) => {
  return (
    <div className="card-list">
      {
        products.map(product => (
          <ProductCard product={product}
          key={product.id}
          isFavorited={favorites.includes(product.id)}
          toggleFavorite={toggleFavorite} />
        ))
      }
    </div>
  )
}

export default ProductList
