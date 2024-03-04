import { Link } from "react-router-dom/cjs/react-router-dom.min";

const BlogList = (props) => { // could also do {blogs, title} to only recieve those
    // Wont need the next two lines if this      ^^^ is used
    const blogs = props.blogs 
    const title = props.title
    const handleDelete = props.handleDelete
    // console.log(props)
    return (  
        <div className="blog-list">
            <h2>{title}</h2>
            {blogs.map((blog)=> (
                <div className='blog-preview' key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                        <h2>{blog.title}</h2>
                        <p>Written by {blog.author}</p>
                    </Link>
                    
                    {/* <button onClick={()=> handleDelete(blog.id)}>delete blog</button> */}
                </div>
            ))}
        </div>
    );
}
 
export default BlogList;