import { useEffect, useState } from "react";

function Pt01() {
    // 좋아요 버튼 
    const [like1, setLike1] = useState(0);
    const [like2, setLike2] = useState(0);
    const [result, setResult] = useState(0);

    const handleOnClick1 = () => {
        setLike1(like1 => like1 + 1)
    }

    const handleOnClick2 = () => {
        setLike2(like2 => like2 + 1)
    }

    useEffect(() => { setResult(prev => prev + (like1 * 10)) }, [like1]);
    useEffect(() => { setResult(prev => prev + (like2 * 100)) }, [like2]);


    return <>
        <button onClick={handleOnClick1}>좋아요1</button>
        <h1>like count1: {like1}</h1>
        <button onClick={handleOnClick2}>좋아요2</button>
        <h1>like count2: {like2}</h1>
        <h1>like sum: {result}</h1>
    </>
}
//유즈이팩트를써서 like1,2 가 변하면 result가변해서 합이되게 
// sum이 될떄 like1을 누르면 10배 곱해서 더하고 2를 누르면 100곱해서 더래하
export default Pt01;