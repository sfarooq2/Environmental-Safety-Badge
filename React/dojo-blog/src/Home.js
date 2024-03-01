import {useState, useEffect} from 'react'
import BlogList from './BlogList'
const Home = () => {
    const [blogs, setBlogs] = useState(null)
    const [isPending, setPending] = useState(true)
    const [error, setError] = useState(null)
    // const [name, setName] = useState('mario')

    // const handleDelete = (id) =>{
    //     const newBlogs = blogs.filter(blog => blog.id !== id)
    //     setBlogs(newBlogs)
    // }
    useEffect(()=> { // Runs every render usually for fetching data or validation
        fetch('http://localhost:8000/blogs')
        .then(res => {
            if(!res.ok){
                throw Error("could not fetch for that resource")
            }
            return res.json()
        })
        .then((data)=>{
            console.log(data)
            setBlogs(data)
            setPending(false)
            setError(null)
        })
        .catch(err=>{
            setPending(false)
            setError(err.message)
        })
        console.log("use effect ran")
    }, [])
    // const [name, setName] = useState('Subhan') 
    // const [age, setAge] = useState(21)
    //let name = 'Mario'
    // const handleClick = (e) =>{
    //     // setName('Jacob')
    //     // setAge(22)
    //     // console.log("Hello World", e)
    // }
    // const handleClickAgain = (name, e) =>{
    //     console.log("Hello "+ name, e)
    // }
    return ( 
        <div className="home">
            {error && <div>{error}</div>}
            {isPending && <div>Loading...</div>}
             {blogs && <BlogList blogs={blogs} title="All Blogs" />} {/*handleDelete={handleDelete}} */}
            {/* <button onClick={()=>setName('Luigi')}>change name</button>
            <p>{name}</p> */}
            {/* <BlogList blogs={blogs.filter((blog)=> blog.author === 'mario')} title="Mario's blogs"/> */}
            {/* <h2>HomePage</h2> */}
            {/* <p>{name} is {age} years old</p> 
            <button onClick={handleClick}>Click Me</button> */}
            {/* <button onClick={(e)=>handleClickAgain('Subhan', e)}>Click me Again</button> */}
        </div>
     );
}
 
export default Home;