import { Children } from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

function App() {
    const ages = [33, 34, 35]
    return <div>
        <Header n="10" n2="20" />
        <Main nums={[10, 20, 30, 40]} names={["김준일", "김준이"]} ages={ages}></Main>
        <Footer phone={"010-1234-4567"} url={"htpp://test.com"} />
        <ParentBox childBox={<ChildBox />}></ParentBox>
        <ParentBox2>
            <ChildBox></ChildBox>
        </ParentBox2>
    </div>
}

function Header(props) {
    //console.log(n); n에 객체로 묶여 하나에 들어간다 props 는 1개의 객체로 묶인다.
    console.log(props.n);
    console.log(props.n2);
    return <header></header>
}

function Main(props) {
    console.log(props);
    return <main>
        <input type="text" />
    </main>
}

function Footer({ phone, url }) {
    const student = {
        name: "김준일",
        age: 33,
        address: "부산진구",
    }

    //객체 구조분해 
    // const name = student.name;
    //const age = student.age;
    //const address = student.address;
    const { name, address } = student; //얘는 key값으로 가져오기때문에 상관없다
    const age = student.age;

    console.log(name);
    console.log(age);
    console.log(address);

    //배열의 구조분해
    const [size, color] = [30, 'red', 'vip']; //순서대로 들어가기때문에 3번은 안들어간다.
    console.log(size, color);

    return <footer></footer>
}

function ParentBox({ childBox }) {

    return <div>
        <h3>부모박스</h3>
        {childBox}
    </div>
}

function ParentBox2({ children }) {
    console.log(props);
    return <div>
        <h3>부모박스2</h3>
        {children}
    </div>
}

function ChildBox() {
    return <div>
        <h3>자식 박스</h3>
    </div>
}

createRoot(document.getElementById('root')).render(<App />)



fx1({ name: "김준일", age: 33 }, [10, 20, 30], "부산진구");

function fx1({ name, age }, [n1, n2, n3], address) {   //매개변수에 받을때부터 구조분해해서 받는다
    //function fx1(student, num, address) {   //원래는 이렇게한다.
    console.log(name);
    console.log(age);
    console.log(n1);
    console.log(n2);
    console.log(n3);
    console.log(address);
}