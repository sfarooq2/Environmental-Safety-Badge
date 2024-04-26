import { useEffect, useState } from "react";
import { Link } from "react-router-dom";



const Admin = () => {
    const [badge, setBadge] = useState('')
    const [sensor, setSensor] = useState('')
    const [name, setName] = useState('')
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)
    const [Thresh, setThresh] = useState('')
    const [Thresh2, setThresh2] = useState('')
    const [allsen, setAllsen] = useState('')
    const [newThresh, setnewThresh] = useState('')
    const [newThresh2, setnewThresh2] = useState('')
    const [SenId, setSenId] = useState('')

    useEffect(() => {
        const fetchBadge = async () => {
            const BadgeResp = await fetch('/api/badge')
            const BadgeJson = await BadgeResp.json()
            if (BadgeResp.ok) {
                setBadge(BadgeJson)
            }
            const LenResp = await fetch('/api/badge/len')
            const LenJson = await LenResp.json()
            if(LenResp.ok){
                setName(LenJson+1)
            }
            const SenResp = await fetch('/api/sensor')
            const SenJson = await SenResp.json()
            if(SenResp.ok){
                setAllsen(SenJson)
            }
        }
        
        fetchBadge()
    }, [])
    const handleSubmit = async (e) => {
        e.preventDefault()
        const newbadge = {name}
        console.log(newbadge)
        const response = await fetch('/api/badge', {
            method: "POST",
            body: JSON.stringify(newbadge),
            headers:{
                "Content-Type": 'application/json'
            }
        })
        const json = await response.json()

        if(!response.ok){
            setError(json.error)
            setSuccess(null)
            console.log("bad")
        }
        if(response.ok){
            setError(null)
            setSuccess("New Badge Added")
            console.log('new Badge added', json)
            setTimeout(()=>{
                setSuccess(null)
            }, 3000)
        }
        setName(name+1)
    }
    const Update = async () =>{
        
        const threshold = newThresh
        const thresholdOp = newThresh2
        let upthresh = ''
        if(threshold == '' && thresholdOp == ''){
            setError("One of the Threshold values must be filled in")
            return
        }
        else if (threshold == ''){
            setError(null)
            console.log(newThresh)
            console.log(newThresh2)
            upthresh = {thresholdOp}

        }
        else if (thresholdOp == ''){
            setError(null)
            upthresh = {threshold}

        }
        else{
            //setError("Something went wrong Please try again")
            setError(null)
            upthresh = {threshold, thresholdOp}

        }
        const response = await fetch('api/sensor/'+SenId, {
            method: 'PATCH',
            body: JSON.stringify(upthresh),
            headers:{
                "Content-Type": "application/json"
            }
        })

        const json = await response.json()

        if(!response.ok){
            setError(json.error)
        }
        if(response.ok){
            setError(null)
            setSuccess("Sensor Threshold Updated")
            console.log('Sensor Threshold Updated', json)
            setTimeout(()=>{
                setSuccess(null)
            }, 3000)
        }


    }
    const handleSensor = async (e) => {
        e.preventDefault()
        const threshold = Thresh
        let newsen = {sensor, threshold}
        if (Thresh2.trim() != ''){
            const thresholdOp = Thresh2
            newsen = {sensor, threshold, thresholdOp}
        }
        console.log(newsen)
        const response = await fetch('/api/sensor', {
            method: "POST",
            body: JSON.stringify(newsen),
            headers:{
                "Content-Type": "application/json"
            }
        })
        const json = await response.json()
        if(!response.ok){
            setError(json.error)
            setSuccess(null)
            console.log("bad")
        }
        if(response.ok){
            setError(null)
            setSuccess("New Sensor Added")
            console.log('new Sensor added', json)
            setTimeout(()=>{
                setSuccess(null)
            }, 3000)
        }
    }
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
                <label for="badgeNum">Badge Number</label>
                <input 
                readOnly 
                name="badgeNum"
                min={name} 
                value={name}
                
                />
                <button onClick={handleSubmit}>Add Badge</button>
            </div>
            <div>
                <p>Sensor Settings</p>
                <label for="senName">Sensor Name</label>
                <input 
                value={sensor}
                name="senName"
                onChange={(e) => setSensor(e.target.value)} 
                type="text" 
                />
                <label for="thresh">Threshold:</label>
                <input 
                name="thresh"
                value={Thresh}
                onChange={(e) => setThresh(e.target.value)}
                type="number" 
                />
                <label for="thresh2">Threshold (Optional):</label>
                <input 
                name="thresh2"
                value={Thresh2}
                onChange={(e) => {
                    setThresh2(e.target.value)

                }
                }
                type="number" 
                />
                <button onClick={handleSensor}>Add Sensor</button>
                {/* <select onMouseOver={(e)=> SetValues(e.target.value)} onMouseLeave={(e)=> SetValues(e.target.value)}> */}
                <select className="input" onChange={ async (e)=>{
                    const sen = e.target.value
                    console.log(sen)
                    const SenIdResp = await fetch('/api/sensor/'+sen)
                    const SenIdJson = await SenIdResp.json()
                    if (SenIdResp.ok) {
                        console.log(SenIdJson)
                        setnewThresh(SenIdJson.threshold)
                        setnewThresh2(SenIdJson.thresholdOp)
                        setSenId(SenIdJson._id)
                    }
                }}>
                {allsen && allsen.map((sen)=>(
                    <option id={sen.name} value={sen._id} key={sen.thresholdOp}>{sen.name}</option>
                ))}
                </select>
                <input 
                value={newThresh}
                onChange={(e)=>setnewThresh(e.target.value)}
                type="number" />
                <input
                value={newThresh2}
                onChange={(e)=>setnewThresh2(e.target.value)} 
                type="number" />
                <button onClick={()=> Update()}>Update Thresholds</button>
                {error && <div className="error">{error}</div>}
                {success && <div className="success">{success}</div>}
            </div>
        </div>
    )
}

export default Admin