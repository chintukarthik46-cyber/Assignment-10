import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ContactList from "../components/ContactList";
import AddContact from "../components/AddContact";
import ViewContact from "../components/ViewContact";
import EditContact from "../components/EditContact";

export let router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <ContactList />
      },
      {
        path: "addcontact",
        element: <AddContact />
      },
      {
        path: "ViewContact/:id",   
        element: <ViewContact />
      },
      {
        path: "EditContact/:id",   
        element: <EditContact />
      }
    ]
  }
]);