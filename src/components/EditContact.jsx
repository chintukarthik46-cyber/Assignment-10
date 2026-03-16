import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";

export default function EditContact() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState({
    name: "",
    email: "",
    contact: "",
    photoUrl: "",
    company: "",
    designation: "",
    group: ""
  });

  // get contact details
  const getContact = async () => {
    try {

      const res = await API.get(`/contacts/${id}`);

      setContact(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getContact();

  }, [id]);

  // handle input change
  const handleChange = (e) => {

    setContact({
      ...contact,
      [e.target.name]: e.target.value
    });

  };

  // update contact
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.put(`/contacts/${id}`, contact);

      navigate("/");

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="container mt-4">

      <h2>Edit Contact</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          value={contact.name}
          className="form-control mb-2"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          value={contact.email}
          className="form-control mb-2"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="text"
          name="contact"
          value={contact.contact}
          className="form-control mb-2"
          placeholder="Phone"
          onChange={handleChange}
        />

        <input
          type="text"
          name="photoUrl"
          value={contact.photoUrl}
          className="form-control mb-2"
          placeholder="Photo URL"
          onChange={handleChange}
        />

        <input
          type="text"
          name="company"
          value={contact.company}
          className="form-control mb-2"
          placeholder="Company"
          onChange={handleChange}
        />

        <input
          type="text"
          name="designation"
          value={contact.designation}
          className="form-control mb-2"
          placeholder="Designation"
          onChange={handleChange}
        />

        <input
          type="text"
          name="group"
          value={contact.group}
          className="form-control mb-3"
          placeholder="Group"
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Update Contact
        </button>

      </form>

    </div>
  );
}