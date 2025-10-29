import TodoForm from "./todoForm";
import Todo from "./todo";
import EditTodoForm from "./edit";
import { useState } from "react";

export default function TodoWrapper(){
    const [todos, setTodos] = useState([])

    function addTodo(todo){
        setTodos([...todos, {id: Date.now(), task: todo, completed: false, isEditing: false}])
        console.log(todos)
    }

    function toggleComplete(id){
        setTodos(todos.map(todo => 
            todo.id === id ? {...todo, completed: !todo.completed} : todo
        ))
    }

    function deleteTodo(id){
        setTodos(todos.filter(todo => {
            return todo.id !== id
        }))
    }

    function editTodo(id){
        setTodos(todos.map((todo) => {
            return todo.id === id ? {...todo, isEditing: !todo.isEditing} : todo
        }))
    }
    
    function editTask(task, id){
        setTodos(todos.map((todo) => {
            return todo.id === id ? {...todo, task, isEditing: !todo.isEditing} : todo
        }))
    }
    return (
        <div className="todo-Wrapper">
            <h1>Get things Done!</h1>
            <TodoForm addTodo={addTodo}/>
            {todos.map((todo, index) => (
                todo.isEditing ? (<EditTodoForm editTodo={editTask} task={todo}/>) : <Todo task={todo} key={index} toggleComplete={toggleComplete} deleteTodo={deleteTodo} editTodo={editTodo}/>
            ))}
        </div>
    )
}