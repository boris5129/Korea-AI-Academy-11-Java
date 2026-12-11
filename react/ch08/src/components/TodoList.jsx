import { useState } from "react";
import "./todolist.css";
import { FaPen, FaTrash, FaCheck, } from "react-icons/fa";
import { MdClose } from "react-icons/md";


function TodoList({ todoObj, setTodoObj, modificationId, setModificationId }) {
    const [modifyForm, setModifyFrom] = useState("");

    const handleModifyFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setModifyFrom(e.target.value);
    }

    const handleCompleteOnChange = (e, todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isComplete: e.target.checked,
                    }
                }
                return todo;
            }),
        }));
        if (modificationId === 1) {
            alert("수정중에는 추가할수 없습니다.");
        }
    }

    const handleEditOnClick = (todoId) => {
        setModificationId(todoId);
        setModifyFrom(todoObj.todos.find(todo => todo.id === todoId).content);

    }

    const handleDeleteOnClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.filter(todo => todo.id !== todoId),
        }))
    }

    const handleCloseOnClick = () => {
        setModifyFrom("");
        setModificationId(0)
    }

    const handleCheckOnClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        content: modifyForm,
                    }
                } return todo;
            }),
        }));
        setModificationId(0)
    }


    return <ul className="todo-list">
        {
            todoObj.todos.map(todo => (
                <li key={todo.id}>
                    {modificationId !== todo.id
                        ? <label>
                            <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)} />
                            <p>{todo.content}</p>
                            <div>
                                <button onClick={() => handleEditOnClick(todo.id)}><FaPen /></button>
                                <button onClick={() => handleDeleteOnClick(todo.id)}><FaTrash /></button>
                            </div>
                        </label>



                        : <label>
                            <input type="text" value={modifyForm} onChange={handleModifyFormOnChange} />
                            <div className="confirm-buttons">
                                <button onClick={() => handleCheckOnClick(todo.id)}><FaCheck /></button>
                                <button onClick={handleCloseOnClick}><MdClose /></button>
                            </div>
                        </label>}
                </li>
            ))
        }

    </ul>
}

export default TodoList;