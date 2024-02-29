import {useState, useEffect} from 'react'
import BlogList from './BlogList'
const Home = () => {
    const [blogs, setBlogs] = useState([
        {title: 'My new Website', body: 'hi ', author: 'mario', id: 1},
        {title: 'Welcome Party', body: 'hi ', author: 'luigi', id: 2},
        {title: 'Web dev top tips', body: 'hi ', author: 'mario', id: 3}
    ])
    const handleDelete = (id) =>{
        const newBlogs = blogs.filter(blog => blog.id !== id)
        setBlogs(newBlogs)
    }
    useEffect(()=> { // Runs every render usually for fetching data or validation
        console.log("use effect ran")
    })
    // const [name, setName] = useState('Subhan') 
    // const [age, setAge] = useState(21)
    //let name = 'Mario'
    const handleClick = (e) =>{
        // setName('Jacob')
        // setAge(22)
        // console.log("Hello World", e)
    }
    const handleClickAgain = (name, e) =>{
        console.log("Hello "+ name, e)
    }
    return ( 
        <div className="home">
            <BlogList blogs={blogs} title="All Blogs" handleDelete={handleDelete}/>
            {/* <BlogList blogs={blogs.filter((blog)=> blog.author === 'mario')} title="Mario's blogs"/> */}
            {/* <h2>HomePage</h2> */}
            {/* <p>{name} is {age} years old</p> 
            <button onClick={handleClick}>Click Me</button> */}
            {/* <button onClick={(e)=>handleClickAgain('Subhan', e)}>Click me Again</button> */}
        </div>
     );
}
 
export default Home;