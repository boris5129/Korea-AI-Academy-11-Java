import "./producttable.css";

function ProductTable({ obj, setObj, productForm, setProductForm, setChecked, Checked }) {

    const handleCheckedOnChange = (e) => {
        setChecked((prev) => ({if(e.target )})) 
    }

    return <div className="product-table">
        <div className="table-info">
            <span>조회<b>${ }</b>건 / 전체 ${ }건 · 선택 <b>${ }</b> 건 </span>
            <span>재고금액 합계 <b>${ }</b> 원</span>
        </div>
        <div className="table-wrap">
            <table >
                <thead>
                    <tr>
                        <th className="check" >
                            <input type="checkbox" disabled />
                        </th>
                        <th value>번호</th>
                        <th>상품코드</th>
                        <th>상품명</th>
                        <th>분류</th>
                        <th>단가</th>
                        <th>재고</th>
                        <th>재고금액</th>
                        <th>등록일</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        obj.objs.map(pf => (
                            <tr key={pf.id}>
                                <td className="check">
                                    <input type="checkbox" onChange={handleCheckedOnChange} />
                                </td>
                                <td className="id" >{pf.id}</td>
                                <td className="code" >{pf.code}</td>
                                <td className="name" >{pf.name}</td>
                                <td className="category" >{pf.category}</td>
                                <td className="price" >{pf.price}</td>
                                <td className="stock">{pf.stock}</td>
                                <td className="" >{pf.price * pf.stock}</td>
                                <td className="regDate">{pf.regDate}</td>
                            </tr>
                        ))

                    }

                </tbody>
            </table>

        </div>
    </div>

    // {
    //     todoObj.todos.map(todo => (
    //                 <li key={todo.id}>
    //                     {modificationId !== todo.id
    //                         ? <label>
    //              <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)} />
    //                  <p>{todo.content}</p>
    //                <div>
    //                     <button onClick={() => handleEditOnClick(todo.id)}><FaPen /></button>
    //                  <button onClick={() => handleDeleteOnClick(todo.id)}><FaTrash /></button>
    //                             </div>
    //                         </label>
    //                         : <label>
    //                             <input type="text" value={modifyForm} onChange={handleModifyFormOnChange} />
    //                             <div className="confirm-buttons">
    //                                 <button onClick={() => handleCheckOnClick(todo.id)}><FaCheck /></button>
    //                                 <button onClick={handleCloseOnClick}><MdClose /></button>
    //                             </div>
    //                         </label>}
}
export default ProductTable;