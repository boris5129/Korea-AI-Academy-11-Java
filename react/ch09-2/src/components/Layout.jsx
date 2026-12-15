import "./layout.css";
import MemberDetail from "./MemberDetail";
import MemberTable from "./MemberTable";
import SearchBar from "./SearchBar";

function Layout({ children, SearchBar }) {

    return <div className="layout">
        <div className="container">
            <header>
                <h1>회원관리</h1>
                {SearchBar}
            </header>
            <main>
                {children}
            </main>
        </div>
    </div>
}

export default Layout;