const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const Blog = require('./models/blog')
// express app
const app = express()

//connet to mongodb
const dbURI = 'mongodb+srv://Jacob:something@capstone-cluster.plhg9yw.mongodb.net/Test?retryWrites=true&w=majority'
mongoose.connect(dbURI) // , {useNewUrlParser: true, useUnifiedTopology: true}
    .then((result)=> app.listen(3000))
    .catch((err)=> console.log(err))


// register view engine
app.set('view engine', 'ejs')

// Middleware and static files
app.use(express.static('public'))
app.use(morgan("dev"))

// mongoose and mongo sandbox routes
// app.get('/add-blog', (req, res)=>{
//     const blog = new Blog({
//         title: 'new Blog',
//         snippet: 'About my new blog',
//         body: 'more about my new blog'
//     })
//     blog.save()
//         .then((result)=>{
//             res.send(result)
//         })
//         .catch((err)=>{
//             console.log(err)
//         })
// })

// app.get('/all-blogs', (req, res) =>{
//     Blog.find()
//        .then((result)=>{
//         res.send(result)
//        })
//        .catch((err)=>{
//         console.log(err)
//        })
// })
// app.get('/single-blog', (req,res)=>{
//     Blog.findById('65bd7c20f5e6c88ed457eedc')
//       .then((result)=>{
//             res.send(result)
//       })
//       .catch((err)=>{
//         console.log(err)
//       })

// })
app.get('/', (req, res) =>{
    

    res.redirect('/blogs')
})
app.get('/about', (req, res) =>{

    //res.sendFile('./LearnNode/about.html', {root: __dirname}) // wants a absolute path so this is how to do it with a relative path
    res.render('about', {title: 'About'})
})

// redirects
// blog routes

app.get('/blogs', (req, res)=>{
    Blog.find().sort({createdAt: -1})
    .then((result)=>{
        res.render('index', {title: 'All Blogs', blogs: result})
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.get('/blogs/create', (req, res)=>{
    res.render('create', {title: "Create"});
})

// 404 page
app.use((req, res) =>{
    res.status(404).render('404', {title: "Page Not Found"}) // wants a absolute path so this is how to do it with a relative path
})