import { useNavigate } from "react-router";
import "./Login.css";

export function Login() {
    const navigate = useNavigate();

    const nextTodo = () => {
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
                    <input className="login-input" placeholder="Email" type="text" />
                    <input className="password-input" placeholder="Password" type="password" />
                    <div className="button-login-container">
                        <button className="button-login" onClick={nextTodo}>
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