import React from "react";

function ListItem({ text }) {
    return <li>{text}</li>
}

function UserList() {
    const users = ["Maya", "Noah", "Olivia", "Pete"];

    return (
        <ul>
            {users.map((user,index) => (
        
            <ListItem key={index} text={user} />

            ))}
        </ul>
    );
}

export default UserList;