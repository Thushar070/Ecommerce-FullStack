import {useSelector,useDispatch} from 'react-redux'
import axios from 'axios'

function CheckoutScreen(){
  const cart=useSelector(state=>state.cart)
  const {cartItems}=cart

  const total=cartItems.reduce((acc,item)=>acc+item.price,0)

  const placeOrder=()=>{
    axios.post(
  "http://127.0.0.1:8000/api/orders/add/",
  {
    orderItems:cartItems,
    totalPrice:total
  },
  {
    headers:{
      Authorization:`Bearer ${localStorage.getItem("token")}`,
      "Content-Type":"application/json"
    }
  }
)
.then(res=>{
  alert("Order placed successfully!")
})
.catch(err=>{
  alert("Token expired. Please login again.")
})

  }

  return(
    <div>
      <h1>Checkout</h1>
      {cartItems.map(item=>(
        <p key={item.product}>{item.name} - ₹{item.price}</p>
      ))}
      <h2>Total: ₹{total}</h2>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  )
}

export default CheckoutScreen
