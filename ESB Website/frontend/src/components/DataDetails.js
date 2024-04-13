const DataDetails = ({data}) => {
    return ( 
        <div className="workout-details">
            <h4>{data.UserID}</h4>
            <p><strong>BadgeNum: </strong>{data.BadgeNum}</p>
            <p><strong>Sensor: </strong>{data.SensorType}</p>
            <p><strong>Reading: </strong>{data.Reading}</p>
            <p><strong>Time: </strong>{data.Time}</p>
            
        </div>
     );
}
 
export default DataDetails;