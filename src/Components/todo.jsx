import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'

export default function Todo({task, toggleComplete, deleteTodo, editTodo}){
    return (
        <div className="todo">
            <p onClick={() => toggleComplete(task.id)} className={`${task.completed ? 'completed' : ''}`}>{task.task}</p>
            <div>
                <FontAwesomeIcon icon={faTrashCan} onClick={() => deleteTodo(task.id)}/>
                <FontAwesomeIcon icon={faPenToSquare} onClick={() => editTodo(task.id)}/>
            </div>
        </div>
    )
}