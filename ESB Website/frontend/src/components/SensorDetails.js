const SensorDetails = ({sensor}) => {
    return ( 
        <div className="workout-details">
            <h4>{sensor.UserID}</h4>
            <p><strong>BadgeNum: </strong>{sensor.BadgeNum}</p>
            <p><strong>Sensor: </strong>{sensor.SensorType}</p>
            <p><strong>Reading: </strong>{sensor.Reading}</p>
            <p><strong>Time: </strong>{sensor.Time}</p>
            
        </div>
     );
}
 
export default SensorDetails;