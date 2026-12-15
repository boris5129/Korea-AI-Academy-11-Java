import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import MemberDetail from "./components/MemberDetail";
import MemberTable from "./components/MemberTable";
import SearchBar from "./components/SearchBar";

function App() {
    // 남 false 여 ture
    const EM_SEARCH = { name: "", grade: "" };
    const member = {
        id: 0,
        memberId: "",
        name: "",
        gender: false,
        grade: "",
        phone: "",
        joinDate: "",
        sms: "",
    }
    const members = [{
        id: 1,
        memberId: "hong01",
        name: "홍길동",
        gender: false,
        grade: "vip",
        phone: "010-1234-5678",
        joinDate: "2023-02-14",
        sms: true,
    }, {
        id: 2,
        memberId: "kim_yj",
        name: "김유진",
        gender: true,
        grade: "gold",
        phone: "010-2222-3333",
        joinDate: "2024-05-03",
        sms: false,
    },
    {
        id: 3,
        memberId: "lee77",
        name: "이도현",
        gender: false,
        grade: "normal",
        phone: "010-7777-8888",
        joinDate: "2025-09-21",
        sms: true,
    },
    {
        id: 4,
        memberId: "park-sa",
        name: "박서아",
        gender: true,
        grade: "silver",
        phone: "010-4545-1212",
        joinDate: "2025-11-30",
        sms: true,
    },
    ]

    const [memberObj, setMemberObj] = useState({
        lastId: 4,
        objs: members,
    });

    const [searchForm, setSearchForm] = useState(EM_SEARCH);

    const [keyword, setKeyword] = useState(EM_SEARCH);

    const filteredmember = memberObj.objs.filter(
        sc => sc.name.includes(keyword.name.trim()) && (sc.grade === keyword.grade || keyword.grade === ""));

    const handleResetOnClick = () => {
        setKeyword(EM_SEARCH)
        setSearchForm(EM_SEARCH)
    }

   

    return <Layout SearchBar={<SearchBar handleResetOnClick={handleResetOnClick} setKeyword={setKeyword} searchForm={searchForm} setSearchForm={setSearchForm} />}>
        <MemberTable memberObj={memberObj} filteredmember={filteredmember} />
        <MemberDetail memberObj={memberObj} setMemberObj={setMemberObj} />
    </Layout>
}

export default App;