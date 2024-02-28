import {useState} from 'react'
const Home = () => {
    const [name, setName] = useState('Subhan') 
    const [age, setAge] = useState(21)
    //let name = 'Mario'
    const handleClick = (e) =>{
        setName('Jacob')
        setAge(22)
        // console.log("Hello World", e)
    }
    const handleClickAgain = (name, e) =>{
        console.log("Hello "+ name, e)
    }
    return ( 
        <div className="home">
            <h2>HomePage</h2>
            <p>{name} is {age} years old</p>
            <button onClick={handleClick}>Click Me</button>
            {/* <button onClick={(e)=>handleClickAgain('Subhan', e)}>Click me Again</button> */}
        </div>
     );
}
 
export default Home;