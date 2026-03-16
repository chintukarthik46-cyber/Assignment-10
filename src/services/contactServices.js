import API from "../api/api";

// get all contacts
export const getContacts = () => API.get("/contacts");

// add new contact
export const addContact = (contact) => API.post("/contacts", contact);

// delete
export const deleteContact = (id) => API.delete(`/contacts/${id}`);

// update
export const updateContact = (id, contact) =>
  API.put(`/contacts/${id}`, contact);