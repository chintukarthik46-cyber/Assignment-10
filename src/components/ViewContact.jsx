import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function ViewContact() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState(null);

  const getContact = async () => {
    try {
      const res = await API.get(`/contacts/${id}`);
      setContact(res.data);
    } catch (error) {
      console.error("Error fetching contact:", error);
    }
  };

  useEffect(() => {
    if (id) {
      getContact();
    }
  }, [id]);

  if (!contact) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <button
          className="btn btn-secondary mb-3"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <div className="row align-items-center">

          <div className="col-md-3 text-center">
            <img
              src={contact.photo}
              alt="profile"
              className="rounded-circle"
              width="150"
              height="150"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="col-md-9">
            <h2>{contact.name}</h2>

            <p><b>Email:</b> {contact.email}</p>
            <p><b>Phone:</b> {contact.phone}</p>
            <p><b>Company:</b> {contact.company}</p>
            <p><b>Designation:</b> {contact.designation}</p>
            <p><b>Group:</b> {contact.group}</p>
          </div>

        </div>
      </div>
    </div>
  );
}