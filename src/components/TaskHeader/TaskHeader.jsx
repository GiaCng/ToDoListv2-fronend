import React, { useState } from "react";
import './TaskHeader.css';
const TaskHeader = ({title, setTitle}) => {

    return (
        <>
        <h4>TODO</h4>
            <div className="title">
                <div onClick={() => setTitle("all")}>All {title === "all" ? <hr /> : <></>}</div>
                <div onClick={() => setTitle("active")}>Active {title === "active" ? <hr /> : <></>}</div>
                <div onClick={() => setTitle("done")}>Done {title === "done" ? <hr /> : <></>}</div>
            </div>
            <hr className="hr" />
        </>

    )
}

export default TaskHeader;

