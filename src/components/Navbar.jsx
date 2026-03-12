import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <section className="container-fluid py-1 bg-dark">
                <Link to='/' className="text-decoration-none">

                    <p className="text-warning"><i className="fa fa-mobile"></i><span className="text-light">Contact </span>Manager</p>
                </Link>
            </section>
        </>
    )
}
