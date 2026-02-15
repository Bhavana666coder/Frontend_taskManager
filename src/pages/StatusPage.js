import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';


const API_URL = 'http://localhost:5000/tasks';

function StatusPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const completedTasks = tasks.filter(t=>t.completed);
  const remainingTasks = tasks.filter(t=>!t.completed);

  return (
    <div style={{ backgroundColor:'#cde8f7', minHeight:'100vh', paddingBottom:'50px' }}>
      <Header />
      <div style={containerStyle}>
        <h2>Completed Tasks</h2>
        <ul>
          {completedTasks.map(t=>(
            <li key={t._id}>{t.title} (Due: {t.due})</li>
          ))}
        </ul>

        <h2>Remaining Tasks</h2>
        <ul>
          {remainingTasks.map(t=>(
            <li key={t._id}>{t.title} (Due: {t.due})</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const containerStyle = {
  maxWidth:'600px',
  margin:'40px auto',
  padding:'30px',
  backgroundColor:'rgba(255,255,255,0.95)',
  borderRadius:'20px',
  boxShadow:'0 8px 20px rgba(0,0,0,0.1)'
};

export default StatusPage;
