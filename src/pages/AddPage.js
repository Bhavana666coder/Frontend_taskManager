import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../components/Header';


const API_URL = 'http://localhost:5000/tasks';

function AddPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [due, setDue] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const addTask = async () => {
    if(!title || !due) return;
    await axios.post(API_URL, { title, due });
    setTitle('');
    setDue('');
    fetchTasks();
  };

  const toggleComplete = async (id) => {
    await axios.put(`${API_URL}/${id}`);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ backgroundColor:'#cde8f7', minHeight:'100vh', paddingBottom:'50px' }}>
      <Header />
      <div style={containerStyle}>
        <h2>Manage Tasks</h2>
        <input type="text" placeholder="Task Name" value={title} onChange={e=>setTitle(e.target.value)} />
        <input type="date" value={due} onChange={e=>setDue(e.target.value)} />
        <button onClick={addTask}>Add Task</button>

        <ul style={{listStyle:'none', padding:0, marginTop:'20px'}}>
          {tasks.map(task=>(
            <li key={task._id} style={{
              marginBottom:'10px',
              backgroundColor: task.completed?'#dcedc8':'#f9f9f9',
              padding:'12px',
              borderRadius:'10px',
              display:'flex',
              justifyContent:'space-between'
            }}>
              <span onClick={()=>toggleComplete(task._id)} style={{cursor:'pointer'}}>
                {task.title} (Due: {task.due})
              </span>
              <button onClick={()=>deleteTask(task._id)}>Delete</button>
            </li>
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

export default AddPage;
