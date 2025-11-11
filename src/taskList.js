import { useState } from "react";

function TaskList() {
    const [isVisible, setVisible] = useState(true);

    const [tasks, setTask] = useState([
        { id: 1, text: "Learn React", done: false },
        { id: 2, text: "Practice Redux", done: false },
        { id: 3, text: "Build Project", done: false }
    ]);

    const [newTask, setNewTask] = useState("");

    const toogleTask = (id) => {
        const updatedTasks = tasks.map((task) =>
            task.id === id ? { ...task, done: !task.done } : task
        );
        setTask(updatedTasks);
    };

    
    const deleteTask =(id)=>{
        setTask(tasks.filter((task) => task.id !== id));
    };

    const handleAdd = (txt) => {
        if (newTask.trim() === "") return;
        const newItem = { id: tasks.length + 1, text: newTask, done: false };
        if (txt === "inStart") {
            setTask((prev) => [newItem, ...prev]);

        } else {
            setTask((prev) => [...prev, newItem]);

        }
        setNewTask("");
    };


    return (
        <div>
            <h3>Orginal Tasks</h3>
            <ul>
                {tasks.map((task, index) => (<li>{task.text}</li>))}
            </ul>
            <br /><br />
            <button onClick={() => setVisible(!isVisible)}>
                {isVisible ? "😝 Hide" : "😛 Show"}
            </button>

            {isVisible &&
                <div>
                    <h3>Task 1</h3>
                    <ul>
                        {tasks.map((task, index) => (
                            <li>
                                <div key={task.id} 
                                onClick={() => toogleTask(task.id)}
                                style={{
                                    cursor: "pointer",
                                    marginBottom: "8px",
                                    padding: "8px 12px",
                                    borderRadius: "6px",
                                    backgroundColor: task.done ? "#d1ffd1" : "#f4f4f4",
                                    textDecoration: task.done ? "line-through" : "none",
                                    transition: "all 0.2s ease",
                                }}>
                                {task.id + " " + task.text}
                                </div>&nbsp;
                                <button onClick={() => deleteTask(task.id)} >❌Delete</button>
                            </li>))}
                    </ul>

                    {tasks.every((task) => task.done) && <p>🎊 All Task Done 🎊</p>}
                    <br /><br />


                    <h3>Task 2</h3>
                    <input type="text" value={newTask} onChange={(e) => setNewTask(e.target.value)}></input>
                    <button onClick={() => handleAdd("inEnd")}>Add Task (in End)</button>
                    <button onClick={() => handleAdd("inStart")}>Add Task (in Start)</button>
                </div>
            }


        </div>

    );
}

export default TaskList;