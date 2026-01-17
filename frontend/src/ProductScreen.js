import {useEffect,useState} from 'react'
import axios from 'axios'
import {useParams,useNavigate} from 'react-router-dom'

function ProductScreen(){
  const {id}=useParams()
  const navigate=useNavigate()
  const [product,setProduct]=useState(null)

  useEffect(()=>{
    axios.get(`http://127.0.0.1:8000/api/products/${id}/`)
      .then(res=>setProduct(res.data))
  },[id])

  const buyNow=async()=>{
    const token=localStorage.getItem("token")

    if(!token){
      alert("Please login")
      navigate("/login")
      return
    }

    try{
      await axios.post(
        "http://127.0.0.1:8000/api/orders/buynow/",
        {productId:Number(id),qty:1},
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )

      navigate("/orders")

    }catch(err){
      if(err.response && err.response.status===401){
        localStorage.removeItem("token")
        alert("Session expired. Login again.")
        navigate("/login")
      }else{
        alert("Order failed")
      }
    }
  }

  if(!product) return <h2>Loading...</h2>

  return(
    <div>
      <h1>{product.name}</h1>
      <img src={`http://127.0.0.1:8000${product.image}`} width="300"/>
      <h2>₹{product.price}</h2>
      <p>{product.description}</p>
      <button onClick={buyNow}>Buy Now</button>
    </div>
  )
}

export default ProductScreen
