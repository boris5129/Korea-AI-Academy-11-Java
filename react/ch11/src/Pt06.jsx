import axios from "axios";
import { useState } from "react";

function Pt06() {
    const [products, setProducts] = useState({
        productName: "",
        quantity: "",
        price: "",
    });

    const handleOnClick = () => {
        axios.post(
            "http://localhost:8080/api/products",
            {
                productName: "상품",
                quantity: "10",
                price: "5000",
            }
        ).then((req) => { console.log("성공", req) })
    }

    const handleRegisterOnClick = async () => {
        const response = await axios.post("http://localhost:8080/api/products", {
            productName: "상품",
            quantity: "10",
            price: "5000",
        });
        console.log(response);
    }

    return <>
        {/* <input type="text" onChange={(e) => {setProducts{ productName: e.target.value } }} />
        <input type="text" onChange={(e) => {setProducts{ quantity: e.target.value } }} />
        <input type="text" onChange={(e) => { }} /> */}
        <button onClick={handleRegisterOnClick}>등록</button>
    </>
}

export default Pt06;