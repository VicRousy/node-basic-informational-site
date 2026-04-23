const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res) => {
	let filename ="";

	if  (req.url === "/") {
		filename = "index.html";
	} else if (req.url === "/about"){
		filename= "about.html";
	} else if (req.ur === "/contact"){
		filename= "contact.html";
	} else {
		filename="404.html";
	}

	fs.readFile(filename, (err, data) => {
		if (err) {
			res.writeHead(404, {'Content-Type' : 'text/html'});
			return res.end("404 Not Found");
		}
		res.writeHead(200, { 'Content-Type' : 'text/html'});
		res.write(data);
		return res.end();
	});
});

server.listen(8080, () => {
	console.log("Server is listening on port 8080");
});