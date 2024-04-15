import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Role = () =>{
    const [roles, setRole] = useState(null)
    const [newname, setnewName] = useState('')
    const [newpower, setnewPower] = useState('')
    const [emptyFields, setEmptyFields] = useState([])
    const [error, setError] = useState(null)
    const [update, setUpdate] = useState(true)
    const [curName, setcurName] = useState('')
    const [curPower, setcurPower] = useState('')
    const [curId, setcurId] = useState('')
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

    const handleSubmit = async (e) => {
        e.preventDefault()
        const name = newname
        const power = newpower
        const newrole = {name, power}
        const response = await fetch('/api/role', {
            method: "POST",
            body: JSON.stringify(newrole),
            headers:{
                "Content-Type": 'application/json'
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
            setnewName('')
            setnewPower('')
            const RoleResp = await fetch('/api/role')
            const RoleJson = await RoleResp.json()
            if (RoleResp.ok) {
                setRole(RoleJson)
            }
        }
    }
    const handleUp = async (newup) =>{
        console.log(newup.power)
        setcurName(newup.name)
        setcurPower(newup.power)
        setcurId(newup._id)
    }
    const Update = async () =>{
        const name = curName
        const power = curPower
        const id = curId
        if(name.trim() == '' || power.trim() == ''){
            setError('Values must be filled in')
        }
        else{
            setError(null)
            console.log(name)
            console.log(power)
            const uprole = {name, power}

            const response = await fetch('api/role/'+id, {
                method: 'PATCH',
                body: JSON.stringify(uprole),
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
                setcurPower('')
                setcurId('')
                setUpdate(true)
                const RoleResp = await fetch('/api/role')
                const RoleJson = await RoleResp.json()
                if (RoleResp.ok) {
                    setRole(RoleJson)
            }
            }

        }
        // const id = curId
        // const uprole = {name, power}
    }
    const handleDel = async (name) =>{
        console.log(name)
        const response = await fetch('/api/role/' + name, {
            method: 'DELETE',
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
          if (response.ok) {
            setError(null)
            setEmptyFields([])
            const RoleResp = await fetch('/api/role')
            const RoleJson = await RoleResp.json()
            if (RoleResp.ok) {
                setRole(RoleJson)
            }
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
                <p>Add a Role</p>
                <label for='roleName'>Rolename</label>
                <input 
                value={newname} 
                onChange={(e) => setnewName(e.target.value)} 
                name='roleName' 
                className={emptyFields.includes('name') ? 'error' : ''}
                type="text" 
                />
                <label for='auth'>Authority</label>
                <input 
                value={newpower} 
                onChange={(e) => setnewPower(e.target.value)} 
                name="auth" 
                min='1' 
                className={emptyFields.includes('power') ? 'error' : ''}
                type="number" />
                <button onClick={handleSubmit}>Add Role</button>
            </div>
            <div>
            <table>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Update User</th>
                        <th>Delete User</th>
                    </tr>
                    
                    {update ? roles && roles.map((role)=>(
                        <tr key="">
                            <td><input readOnly value={role.name} type="text" /></td>
                            <td><input readOnly value={role.power} type="text" /></td>
                            <td><button onClick={()=>{
                                setUpdate(false)
                                handleUp(role)
                            }}>Update</button></td>
                            <td><button onClick={()=> handleDel(role._id)} >Delete</button></td>
                        </tr>
                    )):
                            
                            <tr key="">
                            <td><input 
                            value={curName} 
                            onChange={(e) => setcurName(e.target.value)} 
                            type="text" 
                            /></td>
                            <td><input 
                            onChange={(e) => setcurPower(e.target.value)} 
                            value={curPower} 
                            type="number" /></td>
                            <td><button onClick={()=> Update()}>Update</button></td>
                            <td><button onClick={()=> {
                                setUpdate(true)
                                setError(null)
                             }}>Cancel</button></td>
                        </tr>
                    }
                </table>
                {error && <div className="error">{error}</div>}
            </div>
        </div>
    )
}

export default Role;