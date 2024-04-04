import { useEffect, useState } from "react";
import SensorDetails from '../components/SensorDetails'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
const Home = () => {
    const [sensors, setSensor] = useState(null)
    const [users, setUser] = useState(null)
    const [roles, setRole] = useState(null)

    useEffect(() => {
        const fetchWorkouts = async () => {
          const SenResp = await fetch('/api/sensor')
          const SenJson= await SenResp.json()
          if (SenResp.ok) {
            setSensor(SenJson)
          }
          const UserResp = await fetch('/api/user')
          const UserJson = await UserResp.json()
          if (UserResp.ok) {
            setUser(UserJson)
          }
          const RoleResp = await fetch('/api/role')
          const RoleJson = await RoleResp.json()
          if (RoleResp.ok) {
            setRole(RoleJson)
          }
        }
    
        fetchWorkouts()
      }, [])

    return ( 
        <div className="home">
            <div className="workouts">
                {sensors && sensors.map((sensor) => (
                    <SensorDetails key={sensor._id} sensor={sensor} />
                ))}
                <select>
                  <option value="Radiation">Radiation</option>
                  <option value="Sound">Sound</option>
                  <option value="Temperature">Temperature</option>
                  <option value="Gas">Gas</option>
                </select>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateTimePicker']}>
                  <DateTimePicker label="Basic date time picker" />
                </DemoContainer>
              </LocalizationProvider>
            </div>
        </div>
     );
}
 
export default Home;