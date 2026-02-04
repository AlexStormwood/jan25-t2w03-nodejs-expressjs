
const {app} = require("./server.js");

// Grab the port value from the environment
const PORT = process.env.PORT || 3000;

// // set up and configure the server 
// const express = require('express')
// const app = express()
// const port = 3000

// // configure and mount any routes/controllers on to the server 
// // app.verb(path, callback);
// app.get('/', (req, res) => {
// 	// Sends a string: 
// 	// res.send('Hello World!')
// 	// Sends a string that looks like JSON:
// 	// res.send({message:"Hello, world!"});
// 	// Guaranteed to send JSON as the response body:
// 	res.json({message:"Hello, world!"});
// })

// index.js should just have the import of the "app" variable and
// enough code to run app.listen() 
// this file specifically just starts the server!!!
// boot up / start the server to listen for web traffic 
app.listen(PORT, () => {
	// callback to confirm that the server is now running and active 
	console.log(`Example app listening on port http://localhost:${PORT}`)
})