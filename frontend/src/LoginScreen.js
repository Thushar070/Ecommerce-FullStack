import {useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function LoginScreen(){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const navigate=useNavigate()

  const login=async()=>{
    try{
      const res=await axios.post(
        'http://127.0.0.1:8000/api/login/',
        {
          username:username.trim(),
          password:password.trim()
        }
      )

      localStorage.setItem("token",res.data.access)
      navigate("/")   // 🔥 FORCE UI UPDATE

    }catch{
      alert("Invalid credentials")
    }
  }

  return(
    <div>
      <h1>Login</h1>

      <input
        placeholder="username"
        value={username}
        onChange={e=>setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={e=>setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  )
}

export default LoginScreen
