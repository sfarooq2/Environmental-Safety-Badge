import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const User = () => {
    const [users, setUser] = useState(null)
    const [roles, setRole] = useState(null)

    useEffect(() =>{
        const fetchUsers = async () => {
            const UserResp = await fetch('/api/user')
            const UserJson = await UserResp.json()
            if(UserResp.ok){
                setUser(UserJson)
            }
            const RoleResp = await fetch('/api/role')
            const RoleJson = await RoleResp.json()
            if (RoleResp.ok) {
                setRole(RoleJson)
            }
        }
        fetchUsers()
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
                <p>Add a User</p>
                <input type="text" />
                {/* <p>Select Role</p> */}
                <select>
                    <option value="None">Select Role</option>
                    {roles && roles.map((role)=>(
                        <option value={role.power} key={role._id}>{role.name}</option>
                    ))}
                </select>

                <button>Add User</button>
                <table>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Update User</th>
                        <th>Delete User</th>
                    </tr>
                    
                    {users && users.map((user)=>(
                        <div>
                        <tr key="">
                            <td>{user.name}</td>
                            <td>{user.rolename}</td>
                            <td><button>Update</button></td>
                            <td><button>Delete</button></td>
                        </tr>
                        </div>
                    ))}
                </table>
            </div>
            
        </div>
        
     );
}
 
export default User;