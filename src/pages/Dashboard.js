import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header'; // ✅ default import matches export
import bg from '../bg-dashboard.png';


function Dashboard() {
  return (
    <div style={{ 
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      minHeight: '100vh'
    }}>
      <Header />
      <div style={{display:'flex', justifyContent:'center', marginTop:'100px', gap:'30px'}}>
        <Link to="/status" style={linkStyle}>View Tasks</Link>
        <Link to="/add" style={linkStyle}>Add / Delete Tasks</Link>
        <Link to="/status" style={linkStyle}>Completed / Remaining Tasks</Link>
      </div>
    </div>
  );
}

const linkStyle = {
  textDecoration: 'none',
  backgroundColor: 'white',
  color: '#0288d1',
  padding: '20px 25px',
  borderRadius: '15px',
  fontWeight: 'bold',
  boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
};

export default Dashboard;
