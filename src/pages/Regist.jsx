import { useNavigate } from "react-router";
import "./Login.css";

export function Regist() {
    const navigate = useNavigate();

    const nextTodo = () => {
        navigate('/todos');
    }

    return (
        <>
            <title>Registration</title>
            <div className="login-container-all">
                <div className="login-container">
                    <p className="text-title-login">Registration</p>
                    <input className="login-input" placeholder="Username" type="text" />
                    <input className="login-input" placeholder="Email" type="text" />
                    <input className="password-input" placeholder="Password" type="password" />
                    <div className="button-login-container">
                        <button className="button-login" onClick={nextTodo}>
                            Create account
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}