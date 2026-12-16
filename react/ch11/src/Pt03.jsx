function Pt03() {

    // const arr = [new Promise(), new Promise()]
    // for (let i = 0; i < arr.length; i++) {
    //     arr[i].then();
    // }
    // const obj = {
    //     p2: new Promise(),
    // }
    // coj.p2.then();

    // const p1 = new Promise();
    // p1.then;
    // new Promise().then();      // new 뒤에는 클래스다 생성자니깐 
    // (async () => { })().then();
    // () => new Promise()().then();
    // (() => { return new Promise() })().then();

    const a1 = 10;
    console.log(a1 + 20);
    new Promise(rs => rs(30)).then(r => console.log(a1 + r));
    console.log(a1 + 40);
    const ap = async () => { return 50 };  // return은 promise의 rs 이다.
    ap().then(r => console.log(a1 + r));
    console.log(a1 + 60)

    async function req() {
        return 200;
    }

    const req2 = async () => {          //통쨰로 프로미스다 
        const r1 = await new Promise(rs => rs(100));
        console.log(r1 + a1);
        const r2 = await ap();
        console.log(r2 + a1);
        const r3 = await req();
        console.log(r2 + a1);
    }

    //req, req2는 같다 호이스팅의 차이, await 뒤에는 프로미스 객체
    return <>
    </>
}

export default Pt03;