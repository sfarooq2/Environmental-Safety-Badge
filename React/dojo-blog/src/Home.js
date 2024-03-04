import {useState, useEffect} from 'react'
import BlogList from './BlogList'
import useFetch from './useFetch';
const Home = () => {
    const {data:blogs, isPending, error} = useFetch("http://localhost:8000/blogs")
    // const [name, setName] = useState('mario')

    // const handleDelete = (id) =>{
    //     const newBlogs = blogs.filter(blog => blog.id !== id)
    //     setBlogs(newBlogs)
    // }
    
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