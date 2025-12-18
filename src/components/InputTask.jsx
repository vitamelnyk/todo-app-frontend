import { useState } from 'react';
import { Notyf } from 'notyf';
import axios from 'axios';
import 'notyf/notyf.min.css';
import './InputTask.css';

const notyf = new Notyf();

export function InputTask() {
    const [inputText, setInputText] = useState('');

    async function addTask() {
        try {
            const response = await axios.post('https://todo-app-backend-sz67.onrender.com/api/tasks', {
                title: inputText
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
            );
            if (response.status === 200 || response.status === 201) {
                notyf.success(response.data.message || 'Task created!');
                setInputText('');
            }
        } catch (error) {
            if (error.response) {
                notyf.error(error.response.data.error || 'Error creating task');
            } else {
                notyf.error('Network error');
            }
        }    
    }
    function addToTask() {
        addTask();
    }

    function inputTextTask(event) {
        setInputText(event.target.value);
    }

    function saveInputKey(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    }

    return (
        <div className="input-task-container">
            <input className="input-task-text" type="text" placeholder="New Task"
                value={inputText} onChange={inputTextTask} onKeyDown={saveInputKey} />
            <button onClick={addToTask} className="add-to-task-button" >
                <svg width="30" height="30" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                    <path d="M25 10 L25 40 M10 25 L40 25" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                </svg>
            </button>
        </div>
    )
}