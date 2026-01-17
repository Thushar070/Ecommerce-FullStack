import {Routes,Route,Link,useNavigate} from 'react-router-dom'
import {useEffect} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {listProducts} from './actions/productActions'

import ProductScreen from './ProductScreen'
import CartScreen from './CartScreen'
import CheckoutScreen from './CheckoutScreen'
import LoginScreen from './LoginScreen'
import MyOrdersScreen from './MyOrdersScreen'

function App(){
  const dispatch=useDispatch()
  const navigate=useNavigate()

  const productList=useSelector(state=>state.productList)
  const {loading,products,error}=productList

  const token=localStorage.getItem("token")

  useEffect(()=>{
    dispatch(listProducts())
  },[dispatch])

  const logout=()=>{
    localStorage.removeItem("token")
    navigate("/login")
  }

  return(
    <div>

      <nav style={{padding:'10px',borderBottom:'1px solid black'}}>
        <Link to="/">Home</Link>{" | "}
        <Link to="/cart">Cart</Link>{" | "}
        <Link to="/checkout">Checkout</Link>{" | "}

        {token && <Link to="/orders">My Orders</Link>}{" | "}

        {token ? (
          <span
            onClick={logout}
            style={{cursor:'pointer',color:'red'}}
          >
            Logout
          </span>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>

      <Routes>

        <Route
          path="/"
          element={
            <div>
              <h1>Ecom Store</h1>

              {loading && <h2>Loading...</h2>}
              {error && <h3>{error}</h3>}

              {products && products.map(p=>(
                <div key={p.id}>
                  <Link to={`/product/${p.id}`}>
                    <h2>{p.name}</h2>
                    <img
                      src={`http://127.0.0.1:8000${p.image}`}
                      width="150"
                    />
                  </Link>
                  <p>₹{p.price}</p>
                </div>
              ))}
            </div>
          }
        />

        <Route path="/product/:id" element={<ProductScreen/>}/>
        <Route path="/cart" element={<CartScreen/>}/>
        <Route path="/checkout" element={<CheckoutScreen/>}/>
        <Route path="/login" element={<LoginScreen/>}/>
        <Route path="/orders" element={<MyOrdersScreen/>}/>

      </Routes>

    </div>
  )
}

export default App
