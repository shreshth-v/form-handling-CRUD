import { useState } from "react";
export default function RegistrationForm({ handleAddUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("all fields are required");
    }

    // console.log(formData);
    handleAddUser(formData);

    // alert("Regsitration Successful");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <>
      <div>Registration Form</div>
      <br></br>

      <form onSubmit={handleSubmit}>
        <lable>Name: </lable>
        <input
          type="text"
          placeholder="Enter name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br></br>
        <br></br>

        <lable>Email: </lable>
        <input
          type="email"
          placeholder="Enter email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <br></br>
        <br></br>
        <lable>Password: </lable>
        <input
          type="password"
          placeholder="Enter password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <br></br>
        <br></br>

        <button type="submit"> Register</button>
      </form>
    </>
  );
}
