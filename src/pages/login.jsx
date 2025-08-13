import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate()
    function myBtn() {
        navigate("/dash")
    } 
    return (
        <>
            <div>Login</div>
            <button onClick={myBtn}>Button</button>
        </>
    )
}

export default Login