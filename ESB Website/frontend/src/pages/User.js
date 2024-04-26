import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const User = () => {
    const [users, setUser] = useState(null)
    const [roles, setRole] = useState(null)
    const [error, setError] = useState(null)
    const [emptyFields, setEmptyFields] = useState([])
    const [newname, setnewName] = useState('')
    const [newpass, setnewPass] = useState('')
    const [newrolename, setnewRolename] = useState('')
    const [update, setUpdate] = useState(true)
    const [curName, setcurName] = useState('')
    const [curpass, setcurPass] = useState('')
    const [curRole, setcurRole] = useState('')
    const [curId, setcurId] = useState('')
    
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
    const handleUp = async (newup) =>{
        setcurName(newup.name)
        setcurRole(newup.rolename)
        setcurId(newup._id)
    }
    const Update = async () => {
        const name = curName
        const rolename = curRole
        const id = curId
        if(name.trim() === '' || rolename.trim() === ''){
            setError("Values must be filled in")
        }
        else{
            setError(null)
            const upuser = {name, rolename}


            const response = await fetch('api/user/'+id, {
                method: 'PATCH',
                body: JSON.stringify(upuser),
                headers: {
                    "Content-Type": "application/json"
                }
            })

            const json = await response.json()

            if(!response.ok){
                setError(json.error)
                setEmptyFields(json.emptyFields)

                console.log("bad")
            }
            if(response.ok){
                setError(null)
                setEmptyFields([])
                setcurName('')
                setcurRole('')
                setcurId('')
                setUpdate(true)
                const UserResp = await fetch('/api/user')
                const UserJson = await UserResp.json()
                if(UserResp.ok){
                    setUser(UserJson)
            }
            }

        }
    }
    const handleDel = async (id) => {
        console.log(id)
        const response = await fetch('api/user/'+id,{
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })
        const json = await response.json()
        if(!response.ok){
            setError(json.error)
            setEmptyFields(json.emptyFields)
        }
        if(response.ok){
            setError(null)
            setEmptyFields([])
            const UserResp = await fetch('/api/user')
            const UserJson = await UserResp.json()
            if(UserResp.ok){
                setUser(UserJson)
            }
        }
    }
    const handleAdd = async (e) =>{
        e.preventDefault()
        const name = newname
        const password = newpass
        const rolename = newrolename
        if(
        name.trim() === '' || 
        password.trim() === '' || 
        rolename === 'None')
        {
            console.log("hi")
            //setError('Values must be filled in')
        }
        else{
            setError(null)
            const newuser = {name, password, rolename}
            const response = await fetch('/api/user', {
                method: "POST",
                body: JSON.stringify(newuser),
                headers:{
                    "Content-Type": 'application/json'
                }
            })
            const json = await response.json()
            if(!response.ok){
                setError(json.error)
                setEmptyFields(json.emptyFields)
                console.log(emptyFields)
                console.log(emptyFields.length)
            }
            if(response.ok){
                setError(null)
                setEmptyFields([])
                setnewName('')
                setnewPass('')
                setnewRolename('')
                const UserResp = await fetch('/api/user')
                const UserJson = await UserResp.json()
                if(UserResp.ok){
                    setUser(UserJson)
                }
            }
            console.log(newname)
            console.log(newpass)
            console.log(newrolename)
        }
        
    }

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
                <label for='usname'>Username</label>
                <input 
                value={newname} 
                onChange={(e) => setnewName(e.target.value)}
                name="usname" 
                type="text" />
                <label for="pass">Password</label>
                <input 
                value={newpass} 
                onChange={(e) => setnewPass(e.target.value)} 
                name="pass" 
                type="text" />
                {/* <p>Select Role</p> */}
                <select 
                className="input"
                value={newrolename} 
                onChange={(e) => setnewRolename(e.target.value)}
                >
                    <option value="None">Select Role</option>
                    {roles && roles.map((role)=>(
                        <option value={role.name} key={role._id}>{role.name}</option>
                    ))}
                </select>

                <button onClick={handleAdd}>Add User</button>
                <table>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Update User</th>
                        <th>Delete User</th>
                    </tr>
                    
                    {update ? users && users.map((user)=>(
                        <tr key="">
                            <td>{user.name}</td>
                            <td>{user.rolename}</td>
                            <td><button onClick={()=>{
                                setUpdate(false)
                                handleUp(user)
                            }}>Update</button></td>
                            <td><button onClick={()=> handleDel(user._id)}>Delete</button></td>
                        </tr>
                    )):
                    <tr key="">
                            <td><input 
                            value={curName} 
                            onChange={(e) => setcurName(e.target.value)}
                            type="text" 
                            /></td>
                            <td>
                             <select 
                             className="input"
                             value={curRole}
                             onChange={(e) => setcurRole(e.target.value)}
                             >
                                {roles && roles.map((role)=>(
                                    <option value={role.name} key={role.name}>{role.name}</option>
                                ))}
                             </select>
                            </td>
                            <td><button onClick={()=> Update()}>Update</button></td>
                            <td><button onClick={()=>{
                                setUpdate(true)
                                setError(null)
                            }}>Cancel</button></td>
                        </tr>
                    }
                </table>
                {error && <div className="error">{error}</div>}
            </div>
            
        </div>
        
     );
}
 
export default User;