import { useState } from "react";
import "./productform.css";


function ProductForm({ obj, setObj, productForm, setProductForm }) {

    const handleOnChange = (e) =>
        setProductForm({
            ...productForm,
            [e.target.name]: e.target.value,
        });

    return <fieldset class="product-Form">
        <label>
            <span class="required">상품코드*</span>
            <input type="text" value={productForm.code} name="code" onChange={handleOnChange} />
        </label>
        <label>
            <span class="required">상품명*</span>
            <input type="text" name="name" value={productForm.name} onChange={handleOnChange} />
        </label>
        <label>
            <span class="required">분류*</span>
            <select name="category" value={productForm.category} onChange={handleOnChange}>
                <option value="전자기기">전자기기</option>
                <option value="사무용품">사무용품</option>
                <option value="식품">식품</option>
                <option value="생활용품">생활용품</option>
            </select>
        </label>
        <label>
            <span>단가</span>
            <input min="0" type="number" name="price" value={productForm.price} onChange={handleOnChange} />
        </label>
        <label>
            <span >재고</span>
            <input min="0" type="number" name="stock" value={productForm.stock} onChange={handleOnChange} />
        </label>
        <label>
            <span>등록일</span>
            <input type="date" name="regDate" value={productForm.regDate} onChange={handleOnChange} />
        </label>
    </fieldset>
}

export default ProductForm;