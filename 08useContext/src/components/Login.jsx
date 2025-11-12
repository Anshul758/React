import React from 'react';
import { useContext } from 'react';
import UserContext from '../Context/UserContext';
import { useState } from 'react';
function Login () {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const {setUser} = useContext(UserContext);

    const handleClick = (e) =>{
        e.preventDefault();
        setUser({username,password});
    }
    return (
        <div>
            <input type="text" placeholder='username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="text" placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button onClick={handleClick}>Login</button>
        </div>
    )
}

export default Login;