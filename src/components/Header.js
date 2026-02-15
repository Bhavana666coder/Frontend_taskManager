import React from 'react';
import profileImg from '../profile.png';

function Header() { 
  return (
    <div style={headerStyle}>
      <h1>My List</h1>
      <img src={profileImg} alt="Profile" style={{width:'50px', borderRadius:'50%'}} />
    </div>
  );
}

const headerStyle = {
  display:'flex',
  justifyContent:'space-between',
  alignItems:'center',
  backgroundColor:'#0288d1',
  padding:'15px 30px',
  color:'white'
};

export default Header;  // ✅ must be default export

