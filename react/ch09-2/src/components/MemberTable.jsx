import "./membertable.css";
function MemberTable({ memberObj, filteredmember }) {
    const GRADE_CLASS = {
        "normal": "일반",
        "silver": "실버",
        "gold": "골드",
        "vip": "VIP",
    }
    const smsTrue = filteredmember.filter(st => st.sms).length;



    return <div>
        <section className="member-table">
            <div className="table-info">
                <span>조회
                    <b>{filteredmember.length}</b>
                    명 / 전체 {memberObj.objs.length}명
                </span>
                <span>문자 수신 동의
                    <b>{smsTrue}</b>
                    명
                </span>
            </div>
            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th className="check">
                                <input type="checkbox" name="" id="" />
                            </th>
                            <th>아이디</th>
                            <th>이름</th>
                            <th>성별</th>
                            <th>등급</th>
                            <th>연락처</th>
                            <th>가입일</th>
                            <th>문자수신</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredmember.map(mo => (
                            <tr key={mo.id}>
                                <td className="check">
                                    <input type="checkbox" name="" id="" />
                                </td>
                                <td >{mo.memberId}</td>
                                <td>{mo.name}</td>
                                <td >{mo.gender ? "여" : "남"}</td>
                                <td >
                                    <span className={"badge " + GRADE_CLASS[mo.grade]}>{GRADE_CLASS[mo.grade]}</span>
                                </td>
                                <td>{mo.phone}</td>
                                <td>{mo.joinDate}</td>
                                <td>{mo.sms ? "동의" : "거부"}</td>
                            </tr>))}
                    </tbody>
                </table>
            </div>

        </section>
    </div>
}

export default MemberTable;