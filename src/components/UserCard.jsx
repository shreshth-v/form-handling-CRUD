import { useState } from "react";

export default function UserCard({ user, handleUpdateUser }) {
  const [isEditing, setIsEditing] = useState(false);

  const [editData, setEditData] = useState({
    name: user.name,
    email: user.email,
    // password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditData({
      ...editData,
      [name]: value,
    });
  };

  return (
    <>
      {isEditing ? (
        <div>
          <h3>Edit User</h3>
          <input
            type="text"
            name="name"
            value={editData.name}
            onChange={handleChange}
          />

          <br></br>
          <br></br>
          <input
            type="email"
            name="email"
            value={editData.email}
            onChange={handleChange}
          />
          <br></br>
          <br></br>
          <button
            onClick={() => {
              handleUpdateUser(editData);
            }}
          >
            Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
            }}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Edit
          </button>
        </div>
      )}
    </>
  );
}
