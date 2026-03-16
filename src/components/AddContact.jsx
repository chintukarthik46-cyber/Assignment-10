import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddContact() {

  const navigate = useNavigate();

  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    photo: "",
    company: "",
    designation: "",
    group: ""
  });

  const { name, email, phone, photo, company, designation, group } = contact;

  const onInputChange = (e) => {
    setContact({
      ...contact,
      [e.target.name]: e.target.value
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:6153/contacts", contact);
    navigate("/");
  };

  return (
    <div className="container mt-4">

      <h2>Add Contact</h2>

      {/* PHOTO PREVIEW */}
      {photo && (
        <div className="mb-3">
          <img
            src={photo}
            alt="preview"
            className="rounded-circle"
            width="120"
            height="120"
          />
        </div>
      )}

      <form onSubmit={onSubmit}>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Name"
          name="name"
          value={name}
          onChange={onInputChange}
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          name="email"
          value={email}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Phone"
          name="phone"
          value={phone}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Photo URL"
          name="photo"
          value={photo}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Company"
          name="company"
          value={company}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Designation"
          name="designation"
          value={designation}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Group"
          name="group"
          value={group}
          onChange={onInputChange}
        />

        <button className="btn btn-primary">
          Add Contact
        </button>

      </form>

    </div>
  );
}