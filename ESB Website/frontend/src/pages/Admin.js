import { useEffect, useState } from "react";
import { Link } from "react-router-dom";



const Admin = () => {
    return (
        <div>
            <header>
                <h1>Hello Admin</h1>
            </header>
            {/* <p>User Settings</p> */}
            <Link to='/'>
            <button>Home</button>
            </Link>
            <Link to='/user'>
            <button>User Settings</button>
            </Link>
            <Link to='/role'>
            <button>Role Settings</button>
            </Link>
            <div>
                <p>Badge Settings</p>
                <input readOnly min='5' type="number" />
                <button>Add Badge</button>
            </div>
            <div>
                <p>Sensor Settings</p>
                <input type="text" />
                <button>Add Sensor</button>
            </div>
        </div>
    )
}

export default Admin