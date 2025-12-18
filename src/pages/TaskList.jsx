import { useState, useEffect } from 'react';
import axios from 'axios';
import { Tasks } from '../components/Tasks';
import { InputTask } from '../components/InputTask';
import './TaskList.css';

export function TaskList() {
    const [tasks, setTasks] = useState([])
    useEffect(() => {
        async function fetchTasks() {
            const response = await axios.get('https://todo-app-backend-k74t.onrender.com/api/tasks')
            setTasks(response.data)
        }
        fetchTasks()
    }, [tasks])

    return (
        <>
            <title>To-Do List</title>
            <div className="app-container">
                <Tasks tasks={tasks} />
                <InputTask />
            </div>
        </>
    )
}