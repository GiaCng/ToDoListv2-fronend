
import './App.css';
import TaskForm from './components/TaskForm';
import TaskHeader from './components/TaskHeader/TaskHeader';
import TaskList from './components/TaskList';
import { useState,useEffect } from 'react';
import axios from 'axios';

function App() {
    const [title, setTitle] = useState("toBeDone");
    const [tasks, setTasks] = useState([]);

    useEffect(() =>{
      axios.get("http://localhost:3001/api/")
      .then(res =>{
        console.log(res.data);
        setTasks(res.data);
      })
      .catch(err => console.log(err));
    }, []);

  return (
    <div className="App">
        <TaskHeader title={title} setTitle={setTitle} />
        <TaskForm setTasks={setTasks} />
        <TaskList title={title} tasks={tasks} setTasks={setTasks}/>
    </div>
  );
}

export default App;
