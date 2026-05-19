
import { NavLink, Route, Routes } from "react-router";
import "./App.css";
import UserAdd from "./UserAdd";
import UserList from "./userList";

function App(){
  return(
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/">UserList</NavLink>
          
        </li>
        <li>
          <NavLink to="/add">Add User</NavLink>
        </li>
      </ul>
      {/* <h1>UserList</h1> */}
      {/* <UserList/> */}
      {/* <UserAdd/> */}
      <Routes>
        <Route path="/" element={<UserList/>}/>
        <Route path="/add" element={<UserAdd/>}/>
      </Routes>
    </div>
  )
}
export default App;