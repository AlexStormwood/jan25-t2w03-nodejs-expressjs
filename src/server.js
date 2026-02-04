// Set up and configure the Express server 
// Import the Express package 
const express = require("express");
// Make an instance of an Express server 
const app = express();



// app.verb(path, callback)
app.get("/", (request, response) => {
	
	response.json({
		message: "Hello world! This project is nice and organised!"
	});
});

module.exports = {
	app: app
}