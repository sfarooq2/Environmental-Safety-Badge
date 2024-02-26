const {MongoClient} = require('mongodb')
let dbConnection
let uri = 'mongodb+srv://Jacob:something@capstone-cluster.plhg9yw.mongodb.net/?retryWrites=true&w=majority&appName=Capstone-Cluster' 
module.exports = {
    connectToDb: (cb) =>{
        MongoClient.connect(uri)
        .then((client) =>{
            dbConnection = client.db()
            return cb()
        })
        .catch(err=>{
            console.log(err)
            return cb(err)
        })
    },
    getDb: () => dbConnection
    
}