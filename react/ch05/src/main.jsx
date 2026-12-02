import { Fragment } from 'react';
import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import InputSample from './InputSample';
import MultiInputSamlple from './MultiInputSample';

createRoot(document.getElementById('root')).render(<MultiInputSamlple />)




function App2() {
    const [username1, setUsername] = useState("test1234");
    const [password, setPassword] = useState("12341234");

    const handleResetOnClick = () => {
        setUsername("");
        setPassword("");
    }

    return <>
        {username1}, [password]
        <button onClick={handleResetOnClick}>reset</button>
    </>
}


function App() {
    let count = 0;
    // const username = [usernameValue, (v) => { console.log(10) }];
    // console.log(username[0]);
    // username[1](10);


    // const countState = useState(0);
    // const countValue = countState[0];
    // const setCountValue = countState[1];
    const [countValue, setCountValue] = useState(0);
    const [countValue1, setCountValue1] = useState(0);

    const handleUpOnClick = () => {
        count++;
        console.log(count);
    }

    const handleUpOnClick2 = () => {
        setCountValue(countValue + 1);
    }

    const handleDownOnClick = () => {
        setCountValue1(countValue1 - 1);
    }

    console.log("함수 다시 호출?")

    return <>
        <h1>{count}</h1>
        <button onClick={handleUpOnClick}>+1</button>

        <h1>{countValue}</h1>
        <button onClick={handleUpOnClick2}>+1</button>

        <h1>{countValue1}</h1>
        <button onClick={handleDownOnClick}>-1</button>
    </>
}