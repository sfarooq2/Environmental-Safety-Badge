import { Link } from "react-router-dom"

const Login = () =>{
    return (
        <div>
            <p>Username</p>
            <input type="text" />
            <p>Password</p>
            <input type="text" />
            <Link to='/'>
            <button>Login</button>
            </Link>
        </div>
    )
    
}
export default Login