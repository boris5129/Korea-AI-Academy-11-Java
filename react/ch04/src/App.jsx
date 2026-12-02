import { Fragment } from "react";
import Main2 from "./Main2";
import Main3 from "./Main3";
import Main4 from "./Main4";

function App() {
    return <Fragment>
        <h1>test1</h1>
        <h2>test2</h2>
        <Main2 />
        <Main3 />
        <Main4 isShow page={1} />
    </Fragment>
}
export function App2() {
    return <></>
}

export function App3() {
    return <></>
}
//함수명(컴포넌트명)과 동일한 파일이름을 사용한다.
//export 를 사용한다. (외부껄 가져올떄는 import =>  import가 되려면 export가 되어야한다.)
export default App;