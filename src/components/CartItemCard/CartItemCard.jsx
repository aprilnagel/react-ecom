import './CartItemCard.css'
import { useCart } from '../../contexts/CartContexts'

const CartItemCard = ({product}) => {

  const {removeItem, updateQuantity} = useCart();

  const handleChange = (event) => {
    updateQuantity(product.id, parseInt(event.target.value));
    // console.log(typeof event.target.value)
  }

  return (
    <div className='cartItemCard'>
      <div className="left">
        <img src={product.thumbnail} alt={product.title} />
        <div className="card-info">
          <h4>{product.title}</h4>
          <p>Brand: {product.brand}</p>
          <p>Price: {product.price}</p>
        </div>
      </div>
      <div className="right">
        <input type='number' value={product.quantity} onChange={handleChange}/>
      </div>
      <button onClick={()=>removeItem(product.id)}>Remove</button>
    </div>
  )
}

export default CartItemCard