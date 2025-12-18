import { useNavigate } from "react-router";
import axios from "axios";
import { useState } from 'react';
import "./Login.css";

export function Regist() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');

    function inputEmail(event) {
        setEmail(event.target.value);
    }

    function inputPassword(event) {
        setPassword(event.target.value);
    }
    
    function inputUsername(event) {
        setUsername(event.target.value);
    }

    async function registTodo() {
        const response = await axios.post('https://todo-app-backend-sz67.onrender.com/api/auth/register', {
            username: username,
            email: email,
            password: password
        });
        localStorage.setItem('token', response.data.token);
        navigate('/todos');
    }

    return (
        <>
            <title>Registration</title>
            <div className="login-container-all">
                <div className="login-container">
                    <p className="text-title-login">Registration</p>
                    <input className="login-input" placeholder="Username" type="text" value={username} onChange={inputUsername} />
                    <input className="login-input" placeholder="Email" type="text" value={email} onChange={inputEmail} />
                    <input className="password-input" placeholder="Password" type="password" value={password} onChange={inputPassword} />
                    <div className="button-login-container">
                        <button className="button-login" onClick={registTodo}>
                            Create account
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}