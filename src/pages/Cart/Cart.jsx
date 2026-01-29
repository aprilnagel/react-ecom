import { useCart } from "../../contexts/CartContexts"
import CartItemCard from "../../components/CartItemCard/CartItemCard"
import "./Cart.css"
import { useNavigate } from "react-router-dom"

const Cart = () => {
  const navigate = useNavigate();

  const { cartItems, total } = useCart()

  return (
    <div className="cartContainer">
      {cartItems.length > 0 ?
        cartItems.map(item =>
          <CartItemCard product={item} key={item.id}/>
        )
        :
        <p>Cart is Empty</p>
      }
      <p>Total: {total}</p>
      <button onClick={() => navigate("/checkout")}>Checkout</button>
    </div>
  )
}

export default Cart