import { useEffect, useState } from "react";

function Pt02() {
    const [serverData, setServerData] = useState(null);
    const [serverData2, setServerData2] = useState(null);
    const [form, setForm] = useState("")

    const handleRequestOnClick = () => {
        req({ name: form }).then(resp => {
            alert(`상태코드: ${resp.status}
                ${resp.message}`);
            setServerData(resp.data);
        });
    }

    useEffect(() => {
        if (!!serverData) {
            req2(serverData.address).then(resp => {
                setServerData2(resp);
            });
        }
    }, [serverData]);

    return <>
        <input type="text" placeholder="이름" value={form} onChange={e => setForm(e.target.value)} />
        <button onClick={handleRequestOnClick}>요청</button>
        <h3>조회된 사용자 정보</h3>
        {
            !serverData
                ? <h2>조회 결과 없음.</h2>
                : <h2>이름: {serverData.name}, {serverData.age}, {serverData.address}, {serverData2?.message}</h2>
        }
    </>
}                                               //serverData2? ? 는 객체가 null이나 undifind 가 되면 참조할수없으니 널일떄 아닐때

async function req(params) {
    const users = [{
        name: "김준일",
        age: 33,
        address: "부산진구"
    },
    {
        name: "김준이",
        age: 34,
        address: "동래구",
    },
    {
        name: "김준이",
        age: 34,
        address: "동래구",
    },]

    const foundUser = users.find(u => u.name === params.name);
    if (!foundUser) {
        return {
            status: 404,
            message: "존재하지 않는 사용자입니다.",
            data: null,
        }
    }

    return {
        status: 200,
        message: "사용자 정보를 찾았습니다.",
        data: foundUser
    }
}

async function req2(addr) {
    const addresses = ["부산진구", "남구"];

    if (!addresses.includes(addr)) {
        return {
            status: 404,
            message: "등록되지않은  주소입니다."
        }
    }

    return {
        status: 200,
        message: "등록된 주소입니다."
    }
}

//버튼클릭하면 이름을 가지고 요청을 날리고 요청이 날라간다 

export default Pt02;