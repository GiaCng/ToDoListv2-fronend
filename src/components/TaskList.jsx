import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faTrash } from '@fortawesome/free-solid-svg-icons'
import './TaskList.css';
import axios from "axios";
const TaskList = ({ title, tasks, setTasks }) => {


    const filterTask = tasks.filter(task => {
        if (title === "active") return task.is_done === 0;
        if (title === "done") return task.is_done === 1;
        return true;
    })

    const deleteTask = async (id) => {
        const res = await axios.post("http://localhost:3001/api/deleteTask", {
            id: id
        })
        setTasks(prev => prev.filter(task => task.id !== id));
    }

    const updateTask = async (id) => {
        const res = await axios.post("http://localhost:3001/api/updateTaskDone", {
            id: id
        })
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, is_done: task.is_done === 1 ? 0 : 1 }
                    : task
            )
        );
    }

    console.log(tasks);
    return (
        <div className="taskList">
            <ul className="list">
                {filterTask.map(task => (
                    <li
                        key={task.id}
                        style={{ textDecoration: task.is_done === 1 ? "line-through" : "none" }} >
                        <span onClick={() => { updateTask(task.id) }}>
                            <FontAwesomeIcon className="icon" icon={faCircle} />
                            {task.title}
                        </span>
                        {task.is_done === 1 && <FontAwesomeIcon className="trashIcon" onClick={() => deleteTask(task.id)} icon={faTrash} />}
                    </li>

                ))}
            </ul>
        </div>
    )
}

export default TaskList;

