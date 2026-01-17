import axios from 'axios'
import {CART_ADD_ITEM,CART_REMOVE_ITEM} from '../constants/cartConstants'

export const addToCart=(id)=>async(dispatch)=>{
  const {data}=await axios.get(`http://127.0.0.1:8000/api/products/${id}/`)
  dispatch({
    type:CART_ADD_ITEM,
    payload:{
      product:data.id,
      name:data.name,
      image:data.image,
      price:data.price
    }
  })
}

export const removeFromCart=(id)=>dispatch=>{
  dispatch({type:CART_REMOVE_ITEM,payload:id})
}
