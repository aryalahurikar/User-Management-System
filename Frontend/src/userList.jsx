import { useEffect, useState } from "react";

function UserList() {

  const [userdata, setUserData] = useState([]);

  const url = "http://localhost:5000/users";

  useEffect(() => {
    getUserFunction();
  }, []);

  const getUserFunction = async () => {

    let response = await fetch(url);

    response = await response.json();

    console.log(response);

    setUserData(response);
  };

  const deleteUser = async (id) => {

    let response = await fetch(url + "/" + id, {
      method: "DELETE"
    });

    response = await response.json();

    if (response) {
      alert("Record Deleted");
      getUserFunction();
    }
  };

  return (

    <div className="user-container">

      {/* HEADER */}
      <ul className="user-list user-list-head">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>

      {/* DATA */}
      {
        userdata.map((user, index) => (

          <ul className="user-list" key={index}>

            <li>

              <h2>{user.name}</h2>

              <h2>{user.age}</h2>

              <h2>{user.email}</h2>

              <h2>
                <button onClick={() => deleteUser(user._id)}>
                  Delete
                </button>
              </h2>

            </li>

          </ul>
        ))
      }

    </div>
  );
}

export default UserList;