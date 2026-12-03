import { useState } from "react";

function MultiInputSamlple2() {
    const [inputValues, setInputValues] = useState(
        {
            productName: "",
            quantity: "",
            price: "",
        }
    )

    const initState = {
        productName: "",
        quantity: "",
        price: "",
    }

    const [products, setProducts] = useState(initState);

    const handleOnChange = (e) => {
        setInputValues({
            ...inputValues,
            [e.target.name]: e.target.value,

        });
    }

    const handleOnClick = () => {
        setProducts(inputValues);
        setInputValues({
            productName: "",
            quantity: "",
            price: "",
        })
    }



    return <>
        <input type="text" name="productName" value={inputValues.productName} onChange={handleOnChange} />
        <input type="text" name="quantity" value={inputValues.quantity} onChange={handleOnChange} />
        <input type="text" name="price" value={inputValues.price} onChange={handleOnChange} />
        <button onClick={handleOnClick}>확인</button>

        <div>
            <h1>품명: {products.productName}</h1>
            <h1>수량: {products.quantity}</h1>
            <h1>가격: {products.price}</h1>
        </div>
    </>
}

export default MultiInputSamlple2;