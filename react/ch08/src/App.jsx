import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";

function App() {
    const [modificationId, setModificationId] = useState(0); //0 = 읽기전용 else = 수정모드

    const [todoObj, setTodoObj] = useState({
        lastId: 0,
        todos: [],
    });
    
    console.log(todoObj);

    return <Layout>
        <TodoHeader setTodoObj={setTodoObj} modificationId={modificationId} />
        <TodoList todoObj={todoObj} setTodoObj={setTodoObj} modificationId={modificationId}
            setModificationId={setModificationId} />
    </Layout>;
}

export default App;