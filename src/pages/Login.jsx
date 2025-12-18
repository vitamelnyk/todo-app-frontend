import { useNavigate } from "react-router";
import axios from "axios";
import { useState } from 'react';
import "./Login.css";

export function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function inputEmail(event) {
        setEmail(event.target.value);
    }

    function inputPassword(event) {
        setPassword(event.target.value);
    }

    async function loginTodo() {
        const response = await axios.post('https://todo-app-backend-sz67.onrender.com/api/auth/login', {
            email: email,
            password: password
        })
        localStorage.setItem('token', response.data.token);
        navigate('/todos');
    }

    const nextRegist = () => {
        navigate('/regist');
    }

    return (
        <>
            <title>Login</title>
            <div className="login-container-all">
                <div className="login-container">
                    <p className="text-title-login">Login</p>
                    <input className="login-input" placeholder="Email" type="text" value={email} onChange={inputEmail} />
                    <input className="password-input" placeholder="Password" type="password" value={password} onChange={inputPassword} />
                    <div className="button-login-container">
                        <button className="button-login" onClick={loginTodo}>
                            Login
                        </button>
                        <div className="text-register-login">
                            Don't have an account? <strong onClick={nextRegist}>Register</strong>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}