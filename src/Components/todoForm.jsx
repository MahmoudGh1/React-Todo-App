import {useState} from 'react'


export default function TodoForm({ addTodo }){
    const [task, setTask] = useState("")
    function handleChange(e){
        setTask(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault() // by default when we submit the page reload so we want to prevent that
        addTodo(task)
        setTask("")
    }
    return (
        <form action="" className="todoForm" onSubmit={(e) => handleSubmit(e)}>
            <input type="text" placeholder="What is the task today" className="todo-input" onChange={(e) => handleChange(e)} value={task} required/>
            <button type="submit" className="todo-btn">Add Task</button>
        </form>
    )
}