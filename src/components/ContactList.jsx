import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

export default function ContactList() {

  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredContacts, setFilteredContacts] = useState([]);

  useEffect(() => {
    getContacts();
  }, []);

  const getContacts = async () => {
    const response = await axios.get("http://localhost:6153/contacts");
    setContacts(response.data);
    setFilteredContacts(response.data);
  };

  const deleteContact = async (id) => {
    await axios.delete(`http://localhost:6153/contacts/${id}`);
    getContacts();
  };

  // Debouncing search
  useEffect(() => {
    const delaySearch = setTimeout(() => {

      const result = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setFilteredContacts(result);

    }, 500);

    return () => clearTimeout(delaySearch);

  }, [searchTerm, contacts]);

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>All Contacts</h2>

        <Link to="/addcontact" className="btn btn-success">
          <FaPlus /> Add Contact
        </Link>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search contact by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* CONTACT LIST */}
      {filteredContacts.length === 0 ? (
        <h5 className="text-center">No contacts found</h5>
      ) : (
        filteredContacts.map((contact) => (

          <div key={contact.id} className="card mb-3 p-3">
            <div className="row align-items-center">

              {/* IMAGE */}
              <div className="col-md-2 text-center">
                <img
                  src={contact.photo}
                  alt="profile"
                  className="rounded-circle"
                  width="80"
                  height="80"
                />
              </div>

              {/* DETAILS */}
              <div className="col-md-7">
                <h5>{contact.name}</h5>
                <p>{contact.email}</p>
                <p>{contact.phone}</p>
                <p>{contact.company} • {contact.designation}</p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="col-md-3 text-end">

                <Link
                  to={`/ViewContact/${contact.id}`}
                  className="btn btn-info me-2"
                >
                  <FaEye />
                </Link>

                <Link
                  to={`/EditContact/${contact.id}`}
                  className="btn btn-warning me-2"
                >
                  <FaEdit />
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteContact(contact.id)}
                >
                  <FaTrash />
                </button>

              </div>

            </div>
          </div>

        ))
      )}

    </div>
  );
}