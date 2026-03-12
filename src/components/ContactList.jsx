import { Link } from "react-router-dom";
import { HeadingText } from "../text contstant/commonText";

export default function ContactList() {
  return (
    <>
     <div className="container">
         <div className="row">
            <div className="col">
                <p className="h6">{HeadingText.contactList} <Link to='/addcontact' className="btn btn-primary my-1 px-4 py-1"><i className="fa fa-plus-circle"></i></Link></p>
                <p className="fst-italic">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Itaque eligendi laborum libero labore. Enim, odit magni odio laudantium consequatur deleniti quas, tempore atque expedita, repudiandae incidunt! Maxime dignissimos reiciendis officia?</p>
            </div>
         </div>
         <div className="row">
            <div className="col-md-4">
            <input className="form-control" type="search" placeholder="Search"/>
            </div>
         </div>
     </div>
    </>
  )
}
