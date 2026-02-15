import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddPage from './pages/AddPage';
import StatusPage from './pages/StatusPage';
import Login from './pages/Login';


function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={loggedIn ? <Navigate to="/dashboard"/> : <Login onLogin={()=>setLoggedIn(true)}/>} />
        <Route path="/dashboard" element={loggedIn ? <Dashboard/> : <Navigate to="/"/>} />
        <Route path="/add" element={loggedIn ? <AddPage/> : <Navigate to="/"/>} />
        <Route path="/status" element={loggedIn ? <StatusPage/> : <Navigate to="/"/>} />
      </Routes>
    </Router>
  );
}

export default App;


