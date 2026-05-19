import { useState } from "react";

function UserAdd() {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");

    const createUser = async () => {

        const url = "http://localhost:5000/users";

        let response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, age, email })
        });

        response = await response.json();

        console.log(response);

        if (response) {
            alert("New User Added");

            setName("");
            setAge("");
            setEmail("");

            window.location.reload();
        }
    }

    return (
        <div className="user-form">

            <h1>Add New User</h1>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
            />

            <br /><br />

            <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter age"
            />

            <br /><br />

            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
            />

            <br /><br />

            <button onClick={createUser}>
                Add User
            </button>

        </div>
    );
}

export default UserAdd;