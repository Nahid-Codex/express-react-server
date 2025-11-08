import { use, useState } from "react";

const Users = ({ userPromise }) => {
  const tempoUsers = use(userPromise);
  // console.log(users);
  const [users, setusers] = useState(tempoUsers);
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const user = { name, email };
    console.log(user);

    fetch("http://localhost:4000/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((data) => {
        const newUser = [...users, data];
        setusers(newUser)
      });
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" name="name" />
        <br />
        <input type="email" name="email" id="" />
        <br />
        <input type="submit" value="add to server" />
      </form>
      {users.map((user) => (
        <h2>{user.name}</h2>
      ))}
    </div>
  );
};

export default Users;
