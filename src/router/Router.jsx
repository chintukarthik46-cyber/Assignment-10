import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ContactList from "../components/ContactList";
import AddContact from "../components/AddContact";


export let router=createBrowserRouter([
    {
        path:'/',
        element:<MainLayout/>,
        children:[
            {
               index:true,
               element:<ContactList/>
            },
            {
                path:'addcontact',
                element:<AddContact/>
            }

        ]
    }
])