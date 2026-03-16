import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './index.css';


export default function MainLayout() {
    
    return (
        <>
            <div>
                <div className="row">
                    <div className="col">

                        <Navbar />
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <Outlet />
                    </div>
                </div>
            </div>

        </>
    )
}

