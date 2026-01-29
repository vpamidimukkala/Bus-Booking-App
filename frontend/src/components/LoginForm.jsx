import {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import '../App.css'

const LoginForm = ({onLogin}) =>{
    const [form, setForm] = useState({
        username : '', password: ''
    })

    const navigate = useNavigate()

    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        setForm({...form, [e.target.name] : e.target.value})
    }

const handleSubmit = async(e) => {
    e.preventDefault()
    try {
        const response = await axios.post('http://127.0.0.1:8000/api/login/', form)
        setMessage('Login Success')

        if(onLogin){
            onLogin(response.data.token, response.data.user_id)
            navigate('/')
        }
    } catch (error) {
        setMessage('Login Failed')
    }
    }
    

    return(
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <div>
                    <label>Username</label>
                    <input type="text" name = 'username' value = {form.username} onChange={handleChange}/> <br/>
                    <label>Password</label>
                    <input type="password" name='password' value={form.password}  onChange={handleChange}/><br/>

                    <button type='submit'>Login</button>

                {message && <p>{message}</p>}    
                </div>
            </form>
        </div>
    )
}

export default LoginForm