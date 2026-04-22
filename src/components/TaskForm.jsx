import React, { useState } from "react";
import './TaskForm.css';
import axios from "axios";


const TaskForm = ({ setTasks }) => {

    const [input, setInput] = useState("");

    const createTask = async (input) => {
        try {
            const res = await axios.post("http://localhost:3001/api/createTask", {
                title: input
            })
            
            setInput("");
            setTasks(prev => [...prev,res.data]);
        } catch (error) {
            console.log(error);
        }


    }

    return (
        <div className="taskForm">
            <input type="text" name="task" value={input} onChange={ (e)=>setInput(e.target.value)} placeholder="việc cần làm...." />
            <button onClick={() => {
                createTask(input);
                
                }} >Add</button>
        </div>
    )
}

export default TaskForm;

