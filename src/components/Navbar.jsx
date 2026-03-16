import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <section className="container-fluid py-3 bg-dark h-100 me-2 w-100">
                <Link to='/' className="text-decoration-none fw-semi-bold fs-4 ">

                    <p className="text-warning"><i className="fa fa-mobile"></i><span className="text-light">Contact </span>Manager</p>
                </Link>
            </section>
        </>
    )
}
