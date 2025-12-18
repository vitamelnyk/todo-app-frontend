import axios from "axios";
import './Task.css';

export function Tasks({ tasks }) {
    async function completionTask(taskId) {
        await axios.put(`https://todo-app-backend-sz67.onrender.com/api/tasks/${taskId}`, {}, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
    }

    async function deleteTask(taskId) {
        await axios.delete(`https://todo-app-backend-sz67.onrender.com/api/tasks/${taskId}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
    }

    function deleteButton(taskId) {
        deleteTask(taskId);
    }

    function completionTaskButton(taskId) {
        completionTask(taskId)
    }

    // function rebilityTaskStatus(taskId) {
    //     const task = taskStatus.find(task => taskId === task.taskId)

    //     setTaskStatus(task.taskStatus = !task.taskStatus);
    // }

    return (
        <div className="all-tasks-container">
            {tasks.map(task => {
                return (
                    <div key={task._id} className="task-container" >
                        <div className="circle-task" >
                            <div className="complate-task" onClick={() => completionTaskButton(task._id)}>
                                <svg width="30" height="30" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                                    <circle className={task.status === 'completed' ? "circle-done-container" : "circle-not-container"} cx="25" cy="25" r="24"/>
                                    <path className="completed-container" d="M15 25 L22 32 L35 18" stroke="green" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className={task.status === 'completed' ? "text-task" : "text-not-task"}>{task.title}</div>
                        </div>
                        <div className="button-container-task">
                            <button onClick={() => deleteButton(task._id)} className="delete-button" >
                                <svg
                                    className="delete-back-icon-path"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                <path
                                    className="delete-icon-path"
                                    d="M6 6L18 18M6 18L18 6"
                                    stroke="white"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                </svg>
                            </button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}