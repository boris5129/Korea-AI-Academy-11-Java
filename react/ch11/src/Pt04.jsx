import axios from "axios";

function Pt04() {

    const handleRegisterOnClick = () => {
        axios.post(
            "http://localhost:8080/api/users",
            {
                username: "test11",
                password: "12341234",
                name: "김준일",
                email: "tset@gmail.com",
            }).then((rep) => { console.log("성공", rep) });
    }

    const handleRegisterOnClick2 = () => {
        axios.post(
            "http://localhost:8080/api/posts",
            {
                userId: 1,
                title: "첫 글",
                content: "안녕하세요",
            });
    }
    //버튼2를 눌러서 
    const handleSearchOnClick = async () => {
        const response = await axios.get(
            "http://localhost:8080/api/users",
            {
                params: {
                    page: 1,
                    rowCount: 30,
                },
            }   //현재 이건 config다
        );
        console.log(response);
    };

    const handleSearchOnClick2 = async () => { //다건조회 (배열)
        const response = await axios.get(
            `http://localhost:8080/api/users?page=${1}&rowCount=${30}`
        );
        console.log(response);
    }

    const handleSearchOnClick3 = async () => {  //단건조회
        const userId = 10;
        const response = await axios.get(
            `http://localhost:8080/api/users/${userId}`
        );
        console.log(response);
    }

    const handleSearchOnClick4 = async () => {
        const response = await axios.get(
            `http://localhost:8080/api/posts?id=${1}&phone=${123456789}`
        );
        console.log(response)
    }


    return <>
        <button onClick={handleRegisterOnClick}>등록</button>
        <button onClick={handleRegisterOnClick2}>등록2</button>
        <button onClick={handleSearchOnClick}>조회</button>
        <button onClick={handleSearchOnClick2}>조회2</button>
        <button onClick={handleSearchOnClick3}>조회3</button>
        <button onClick={handleSearchOnClick4}>조회4</button>
    </>
}


export default Pt04;