import Todo from "./todo";
import {useState} from 'react'


export default function EditTodoForm({ editTodo , task}){
    const [taskvalue, setTask] = useState(task.task)
    function handleChange(e){
        setTask(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault() // by default when we submit the page reload so we want to prevent that
        editTodo(taskvalue, task.id) // we didn't pass any arguments in the wrapper because we pass it here so we don't need to pass there.
        setTask("")
    }
    return (
        <form action="" className="todoForm" onSubmit={(e) => handleSubmit(e)}>
            <input type="text" placeholder="Update Task" className="todo-input" onChange={(e) => handleChange(e)} value={taskvalue} required/>
            <button type="submit" className="todo-btn">Update</button>
        </form>
    )
}