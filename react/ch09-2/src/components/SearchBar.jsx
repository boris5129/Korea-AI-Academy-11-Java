import "./searchbar.css";

function SearchBar({ setKeyword, searchForm, setSearchForm, handleResetOnClick }) {

    const handleSearchOnClick = () => {
        setKeyword(searchForm);
    }
    const handleSearchInputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearchOnClick();
        }
    }


    return <div className="search-bar">
        <label >
            <input type="text" value={searchForm.name} onKeyDown={handleSearchInputOnKeyDown} onChange={(e) => setSearchForm({ ...searchForm, name: e.target.value })} />
        </label>
        <label >
            <select className="grade" value={searchForm.grade} onChange={(e) => setSearchForm({ ...searchForm, grade: e.target.value })}>
                <option value="">전체</option>
                <option value="normal">일반</option>
                <option value="silver">실버</option>
                <option value="gold">골드</option>
                <option value="vip">VIP</option>
            </select>
        </label>
        <button className="btn-search" onClick={handleSearchOnClick} >조회</button>
        <button className="btn-reset" onClick={handleResetOnClick}>초기화</button>
    </div >
}

export default SearchBar;