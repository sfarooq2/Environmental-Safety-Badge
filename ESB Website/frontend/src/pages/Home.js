import { useEffect, useState } from "react";
import DataDetails from '../components/DataDetails'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
//import { usePageContext } from "../hooks/usePageContext";
import { Link } from "react-router-dom";
import {Line} from "react-chartjs-2"
import {
  Chart as ChartJS, 
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const Home = () => {
    const [sensors, setSensor] = useState(null)
    const [datas, setData] = useState(null)
    const [users, setUser] = useState(null)
    const [roles, setRole] = useState(null)
    const [badges, setBadge] = useState(null)
    //const {page} = usePageContext
    const handleSubmit = async () => {
        //page({})
    }
    useEffect(() => {
        const fetchWorkouts = async () => {
          const DataResp = await fetch('/api/data')
          const DataJson= await DataResp.json()
          if (DataResp.ok) {
            setData(DataJson)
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
          const BadgeResp = await fetch('/api/badge')
          const BadgeJson = await BadgeResp.json()
          if (BadgeResp.ok) {
            setBadge(BadgeJson)
          }
          const SenResp = await fetch('/api/sensor')
          const SenJson= await SenResp.json()
          if (SenResp.ok) {
            setSensor(SenJson)
          }
        }
    
        fetchWorkouts()
      }, [])
    const options = {}
    const data = {}
    const lineChartData = {
      labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
        "hun"
      ],
      datasets:[
        {
          label: "Steps",
          data: [3000,4000,5000,6000,7000,8000,9000, 4000],
          borderColor: "blue"
        }
      ]
    }
    return ( 
        <div className="home">
            <div className="workouts">
              <Link to='/admin'>
                <button>Admin</button>
              </Link>
              <Link to='/Login'>
              <button>Logout</button>
              </Link>
                
                <select>
                  <option value="None" key="">Please Select a Sensor</option>
                {sensors && sensors.map((sensor) =>(
                  <option value={sensor.name} key={sensor.name}>{sensor.name}</option>
                  ))}
                </select>
                
                <select>
                <option value="None" key="">Please Select a User</option>
                {users && users.map((user) =>(
                  <option value={user.name} key={user.name}>{user.name}</option>
                  ))}
                </select>
                <select>
                <option value="None" key="">Please Select a Badge</option>
                {badges && badges.map((badge) =>(
                  <option value={badge.name} key={badge.name}>{badge.name}</option>
                  ))}
                </select>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateTimePicker']}>
                  <DateTimePicker label="Basic date time picker" views={['year', 'month', 'day']} />
                  <DateTimePicker label="Basic date time picker 2" views={['year', 'month', 'day']} />
                </DemoContainer>
              </LocalizationProvider>
              <Line options={options} data={lineChartData} />
            </div>
        </div>
     );
}
 
export default Home;