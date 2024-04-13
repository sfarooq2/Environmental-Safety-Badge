import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Role = () =>{
    const [roles, setRole] = useState(null)

    useEffect(() => {
        const fetchRoles = async () => {
            const RoleResp = await fetch('/api/role')
            const RoleJson = await RoleResp.json()
            if (RoleResp.ok) {
                setRole(RoleJson)
            }
        }
        fetchRoles()
    }, [])
    return (
        <div>
            <header><h1>Hello ADMIN</h1></header>
            <Link to='/'>
            <button>Home</button>
            </Link>
            <Link to='/admin'>
                <button>Admin</button>
            </Link>
            <div>
                <p>Add a Role</p>
                <input type="text" />
                <p>Authority</p>
                <input type="number" />
                <button>Add Role</button>
            </div>
            <div>
            <table>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Update User</th>
                        <th>Delete User</th>
                    </tr>
                    
                    {roles && roles.map((role)=>(
                        <div>
                        <tr key="">
                            <td>{role.name}</td>
                            <td>{role.power}</td>
                            <td><button>Update</button></td>
                            <td><button>Delete</button></td>
                        </tr>
                        </div>
                    ))}
                </table>
            </div>
        </div>
    )
}

export default Role;