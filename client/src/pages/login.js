import React , { useState } from "react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

export default function Login() {
    const [email ,setEmail] = useState(' ');
    const [password ,setPassword] = useState(' ');
    const navigate = useNavigate();

    const submit = async (event) => {
        event.preventDefault();
        try {
            const res = await api.post("/auth/login" , {email,password});
            localStorage.setItem ("token", res.data.token);
            localStorage.setItem("user",JSON.stringify(res.data.user));
            navigate("/");
        }
        catch(err){
            alert(err.response?.data?.msg || 'Login failed');
        }
    }
}


return (<div style = {{ maxWidth : 420 , margin : '40px auto'}}>
    <h2>Login</h2>
    <form onSubmit = { submit }>
        <div><input placeholder = "Email" value = { email } onChange = { event => setEmail (event.target.value) }/></div>
        <div><input placeholder = "Password" type = "password" value = { password } onChange = {(event) => setPassword(event.target.value)}/></div>
        <button type = "submit">Login</button>

    </form>

</div>)