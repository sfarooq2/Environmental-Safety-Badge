import { useEffect, useState } from "react";
import DataDetails from '../components/DataDetails'
//import ChartComponent from "../components/ChartComponenet";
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
    const [cursen, setCursen] = useState(null)
    const [datas, setData] = useState(null)
    const [users, setUser] = useState(null)
    const [curUser, setCurUser] = useState(null)
    const [roles, setRole] = useState(null)
    const [badges, setBadge] = useState(null)
    const [curbadge, setCurbadge] = useState(null)
    const [stime, setStime] = useState('')
    const [etime, setEtime] = useState('')
    //const [chart, setChart] = useState(null)
    let chart = ''
    let senthresh = ''
    let cursensor = ''
    //const {page} = usePageContext
    const ChartComponent = () => {
      const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
          {
            label: 'ESB Data',
            data: [],
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1,
          },
        ],
      });
    
      // Function to update chart data
      const updateChartData = async () => {
        const SenIdResp = await fetch('/api/sensor/'+cursen)
        const SenIdJson= await SenIdResp.json()
        if (SenIdResp.ok) {
          senthresh = SenIdJson
        }
        console.log(senthresh)
        cursensor = senthresh.name
        console.log(cursensor)
        const ChartResp = await fetch(`/api/data/${curUser}&${cursensor}&${curbadge}&${stime}&${etime}`)
        const ChartJson = await ChartResp.json()
        if(ChartResp.ok){
          chart = ChartJson
        }
        console.log(chart)
        let newData = ''
        // Generate new data (for demonstration, you can replace this with your own logic)
        if(senthresh.thresholdOp != null){
          console.log(senthresh.thresholdOp)
           newData = chart.map((cur) => cur.Reading<senthresh.threshold && cur.Reading > senthresh.thresholdOp  ? cur.Reading: ''); // || cur.Reading > senthresh.thresholdOp
        }
        else{
          newData = chart.map((cur) => cur.Reading<senthresh.threshold ? cur.Reading: ''); // || cur.Reading > senthresh.thresholdOp
        }
        const newLabels = chart.map((cur)=>new Date(cur.Time).toUTCString())
        // const newLabels = chart.map((cur)=> cur.Reading<senthresh.threshold ? new Date(cur.Time).toUTCString(): '')
        const overData = chart.map((cur) => cur.Reading>=senthresh.threshold || cur.Reading <= senthresh.thresholdOp ? cur.Reading: '') //  || cur.Reading <= senthresh.thresholdOp
        const data = chart.map((cur)=> senthresh.threshold)
        const dataOp = chart.map((cur)=> senthresh.thresholdOp)
        // Update the state with the new data
        setChartData({
         
          labels: newLabels,
          datasets: [{ ...chartData.datasets[0], data: newData }, 
          {...chartData[0],label:"Above Threshold", borderColor:'rgb(189, 38, 58)' ,data:overData},
           {...chartData[0],label:"Threshold Limit", borderColor:'rgb(58, 189, 58)' ,data:data},
           {...chartData[0],label:"Threshold Op", borderColor:'rgb(158, 14, 158)' ,data:dataOp}
          ],
        });
      };
    
      return (
        <div>
          <h2>Device Data</h2>
          <button onClick={updateChartData}>Update Chart</button>
          <Line data={chartData} />
        </div>
      );
    };
    const handleSubmitId = async (id) =>{
        console.log(id)
        const SenIdResp = await fetch('/api/sensor/'+id)
        const SenIdJson= await SenIdResp.json()
        if (SenIdResp.ok) {
          senthresh = SenIdJson
        }
        console.log(senthresh)
        cursensor = senthresh.name
        console.log(cursensor)
    }
    const handleSubmit = async () => {
        //page({})
        console.log(stime)
        console.log(etime)
        const ChartResp = await fetch(`/api/data/${stime}&${etime}`)
        const ChartJson = await ChartResp.json()
        if(ChartResp.ok){
          chart = ChartJson
        }
        console.log(chart)
        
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
          data: chart,
          borderColor: "blue"
        }
      ]
    }
    return ( 
        <div className="home">
            <div className="workouts">
              <div className="Nav">
                <Link to='/admin'>
                  <button>Admin</button>
                </Link>
                <Link to='/Login'>
              <button>Logout</button>
              </Link>

              </div>
              
                
                <select className="input" onChange={(e) => setCursen(e.target.value)}> {/* (e) => setCursen(e.target.value) */}
                  <option value="None" key="">Please Select a Sensor</option>
                {sensors && sensors.map((sensor) =>(
                  <option value={sensor._id} key={sensor.name}>{sensor.name}</option>
                  ))}
                </select>
                
                <select className="input" onChange={(e) => setCurUser(e.target.value)}>
                <option value="None" key="">Please Select a User</option>
                {users && users.map((user) =>(
                  <option value={user._id} key={user.name}>{user.name}</option>
                  ))}
                </select>
                <select className="input" onChange={(e) => setCurbadge(e.target.value)}>
                <option value="None" key="">Please Select a Badge</option>
                {badges && badges.map((badge) =>(
                  <option value={badge.name} key={badge.name}>{badge.name}</option>
                  ))}
                </select>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateTimePicker']}>
                  <DateTimePicker className="input" onChange={(e)=>setStime(e.$d.toISOString())}  label="Basic date time picker" views={['year', 'month', 'day']} />
                  <DateTimePicker className="input" onChange={(e)=> setEtime(e.$d.toISOString())}  label="Basic date time picker 2" views={['year', 'month', 'day']} />
                </DemoContainer>
              </LocalizationProvider>
              {/* <Line options={options} data={lineChartData} /> */}
              {/* <button onClick={handleSubmit}>Refresh</button> */}
              <ChartComponent />
            </div>
        </div>
     );
}
 
export default Home;