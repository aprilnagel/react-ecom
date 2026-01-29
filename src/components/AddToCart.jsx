import { useCart } from "../contexts/CartContexts";

const AddToCart = ({product}) => {

  const {addToCart} = useCart()

  //Logic to add a product to cart

  return (
    <button onClick={(event) => {
      event.stopPropagation(); // Prevents the click from propagating to parent elements meaning the user can click Add to Cart without navigating away to the product detail page
      addToCart(product);
    }}>AddToCart</button>
  )
}

export default AddToCart