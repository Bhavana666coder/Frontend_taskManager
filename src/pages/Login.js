import React, { useState } from 'react';
import bg from '../bg-login.png';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // hardcoded demo credentials
    if(email === 'bhavana@gmail.com' && password === '1234'){
      onLogin(); // navigate to dashboard
    } else {
      alert('Wrong username or password!');
    }
  };

  return (
    <div style={{
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingRight: '50px'
    }}>
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.9)',
        padding: '40px',
        borderRadius: '20px',
        maxWidth: '350px'
      }}>
        <h2>Login</h2>
        <input type="text" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={inputStyle}/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={inputStyle}/>
        <button onClick={handleLogin} style={buttonStyle}>Login</button>
      </div>
    </div>
  );
}

const inputStyle = {
  display:'block',
  width:'100%',
  margin:'15px 0',
  padding:'10px',
  borderRadius:'10px',
  border:'1px solid #ccc'
};

const buttonStyle = {
  display:'block',
  width:'100%',
  margin:'10px 0',
  padding:'10px',
  borderRadius:'10px',
  border:'none',
  backgroundColor:'#0288d1',
  color:'white',
  fontWeight:'bold',
  cursor:'pointer'
};

export default Login;

