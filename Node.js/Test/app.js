const express = require('express')
const morgan = require('morgan')

// express app
const app = express()

//connet to mongodb
const dbURI = 'mongodb+srv://<username>:<password>@capstone-cluster.plhg9yw.mongodb.net/?retryWrites=true&w=majority'



// register view engine
app.set('view engine', 'ejs')
// listen for requests
app.listen(3000)

// Middleware and static files
app.use(express.static('public'))

app.use(morgan("dev"))

app.get('/', (req, res) =>{
    const blogs = [
        {title: "Yoshi finds eggs", snippet: "Lorem Ipsum is simply dummy text of the printing"},
        {title: "Mario finds stars", snippet: "Lorem Ipsum is simply dummy text of the printing"},
        {title: "How to beat Bowser", snippet: "Lorem Ipsum is simply dummy text of the printing"}
    ]
    //res.sendFile('./LearnNode/index.html', {root: __dirname}) // wants a absolute path so this is how to do it with a relative path
    res.render('index', {title: "Home", blogs}) // same thing as blogs: blogs
})
app.get('/about', (req, res) =>{

    //res.sendFile('./LearnNode/about.html', {root: __dirname}) // wants a absolute path so this is how to do it with a relative path
    res.render('about', {title: 'About'})
})

// redirects
app.get('/blogs/create', (req, res)=>{
    res.render('create', {title: "Create"});
})

// 404 page
app.use((req, res) =>{
    res.status(404).render('404', {title: "Page Not Found"}) // wants a absolute path so this is how to do it with a relative path
})