import { useState } from "react";

function MultiInputSamlple4() {
    const [total, setTotal] = useState(0);


    const nums = [
        {
            name: "num1",
            checked: false,
            value: "",
        },
        {
            name: "num2",
            checked: false,
            value: "",
        },
        {
            name: "num3",
            checked: false,
            value: "",
        },
        {
            name: "num4",
            checked: false,
            value: "",
        },
    ];

    const [num, setNum] = useState(nums);

    const handleCheckOnChange = (e) => {
        const n = num.map(form => {
            if (e.target.name === form.name) {
                return {
                    ...form,
                    checked: e.target.checked,
                }

            } return form;
        }
        )
        setNum(n);
    }

    const handleTextOnClick = (e) => {
        const n = num.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value,
                }

            } return form;
        }
        )
        setNum(n);
    }

    const handleOnClick = (e) => {
        let total = 0;
        for (let i = 0; i < num.length; i++) {
            if (num[i].checked) {
                total += Number(num[i].value);

            }
        } setTotal(total);
    }
   
    return <>
        {
            num.map(form => (
                <>
                    <input type="checkbox" name={form.name} checked={form.checked} onChange={handleCheckOnChange} />
                    <input type="text" name={form.name} value={form.value} onChange={handleTextOnClick} />
                </>
            ))
        }
        <button onClick={handleOnClick}>합산</button>
        <h1>합계: {total}</h1>
    </>;
}

export default MultiInputSamlple4;