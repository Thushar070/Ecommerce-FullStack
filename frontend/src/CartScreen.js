import {useSelector,useDispatch} from 'react-redux'
import {removeFromCart} from './actions/cartActions'

function CartScreen(){
  const cart=useSelector(state=>state.cart)
  const {cartItems}=cart
  const dispatch=useDispatch()

  return(
    <div>
      <h1>Shopping Cart</h1>
      {cartItems.map(item=>(
        <div key={item.product}>
          <img src={`http://127.0.0.1:8000${item.image}`} width="80"/>
          <p>{item.name}</p>
          <p>₹{item.price}</p>
          <button onClick={()=>dispatch(removeFromCart(item.product))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

export default CartScreen
