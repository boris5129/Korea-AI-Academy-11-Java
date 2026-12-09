import { useState } from "react";
import "./todoheader.css";

function TodoHeader({ setTodoObj, modificationId }) {

    const [todoForm, setTodoForm] = useState("");

    const handleInputOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setTodoForm(e.target.value);
    }

    const handleSubmitOnClick = () => {
        // const newId = todoObj.lastId + 1

        // const newTodo = {
        //     id: todoObj.lastId + 1,
        //     content: todoForm,
        //     isComplete: false,
        // }

        // const newTodos = [...todoObj.todos, newTodo];

        // setTodoObj({
        //     lastId: newId,
        //     todos: newTodos
        // })
        if (modificationId !== 0) return;
        setTodoObj((prev) => ({             //함수정의로하면 기존상태값이 매개로들어감
            lastId: prev.lastId + 1,
            todos: [...prev.todos, {
                id: prev.lastId + 1,
                content: todoForm,
                isComplete: false,
            }],
        }));
        setTodoForm("");
    }
    const handleTodoFormOnEnterKeyDown = (e) => {
        console.log(e);
        if (e.key === "Enter") {
            handleSubmitOnClick();
        }
    }

    return <div className="todo-header">
        <input disabled={modificationId !== 0} type="text" placeholder="내용을 입력하세요.(최대 25자)" value={todoForm} onChange={handleInputOnChange} onKeyDown={handleTodoFormOnEnterKeyDown} />
        <button onClick={handleSubmitOnClick} disabled={modificationId !== 0}>추가</button>
    </div>
}

export default TodoHeader;