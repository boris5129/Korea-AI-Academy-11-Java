
function Pt05() {

    const axios = {
        post: async (url, data) => {
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json",
                }
            });
            const responseJson = await response.json();
            return {
                config: {},
                data: responseJson,
                status: response.status,
                statusText: response.statusText,
                duration: 0,
                header: response.headers,
                request: null,
            }
        },

    }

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

    return <>
        <button onClick={handleRegisterOnClick}>등록</button>
    </>
}

export default Pt05;