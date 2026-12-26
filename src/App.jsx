import { useState } from "react";
import "./App.css";

import RegistrationForm from "./components/RegistrationForm.jsx";
import UserCard from "./components/UserCard.jsx";

function App() {
  const [users, setUsers] = useState([]);

  const handleAddUser = (newUser) => {
    setUsers([...users, { ...newUser, id: Date.now() }]);
  };

  const handleUpdateUser = (updatedUser) => {
    const updatedUsers = users.map((user) => {
      if (user.id === updatedUser.id) {
        return updatedUser;
      }
      return user;
    });
    setUsers(updatedUsers);
  };

  return (
    <>
      <RegistrationForm handleAddUser={handleAddUser} />
      {users.map((user) => {
        return (
          <UserCard
            key={user.id}
            user={user}
            handleUpdateUser={handleUpdateUser}
          />
        );
      })}
    </>
  );
}

export default App;
