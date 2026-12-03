import { Fragment } from 'react';
import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import InputSample from './InputSample';
import MultiInputSamlple from './MultiInputSample';
import MultiInputSamlple2 from './MultiInputSample2';
import MultiInputSample3 from './MultiInputSample3';
import MultiInputSamlple4 from './MultiInputSample4';

createRoot(document.getElementById('root')).render(<MultiInputSamlple4 />)

function App4() {

    let nums = [10, 20, 30, 40];

    nums = nums.map(n => {      //nums 의 배열의 값들을 n에다가 순서대로 담아
        if (n === 20) {             // n의값이 20인 애들은 
            return 50;              //값을 50으로 바꿔
        }
        return n;           //아닌애들은 그대로 나와       
    })

    return <></>
}

function App3() {

    const e = {
        target: {
            name: "username",
            value: "test1111",
        }
    }

    let user = {
        username: "test",
        password: "1234",
        name: "테스트",
    }

    user = {
        username: "test",
        password: "1234",
        name: "테스트",
        username: "test1324",
    }

    // user = { //위랑 같은 뜻
    //     ...user,
    //     username: "test1324",
    // }

    user = {
        ...user,
        [e.target.name]: e.target.value
    }
    return <></>
}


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