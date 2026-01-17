import {useEffect,useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function MyOrdersScreen(){
  const [orders,setOrders]=useState([])
  const navigate=useNavigate()

  useEffect(()=>{
    const token=localStorage.getItem("token")

    if(!token){
      navigate("/login")
      return
    }

    axios.get(
      "http://127.0.0.1:8000/api/orders/my/",
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    )
    .then(res=>setOrders(res.data))
    .catch(()=>{
      localStorage.removeItem("token")
      navigate("/login")
    })

  },[navigate])

  return(
    <div>
      <h1>My Orders</h1>

      {orders.length===0 && <p>No orders</p>}

      {orders.map(order=>(
        <div key={order.id} style={{border:'1px solid black',margin:'10px',padding:'10px'}}>
          <h3>Order #{order.id}</h3>
          <p>Total: ₹{order.totalPrice}</p>
          <p>Date: {order.createdAt}</p>
        </div>
      ))}
    </div>
  )
}

export default MyOrdersScreen
