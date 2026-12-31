
const http = require('http');
const PORT = 3000;

let course = {
    id: 101,
    courseName: "Data Structures",
    courseCode: "CSE201",
    department: "Computer Science"
};

const server = http.createServer((req, res) => {

    console.log(`Request Received: ${req.method} ${req.url}`);

    res.setHeader("Content-Type", "application/json");

    // GET route - Read course
    if (req.method === 'GET' && req.url === '/course') {

        res.statusCode = 200;
        res.end(JSON.stringify(course));
    }

    // POST route - Create course
    else if (req.method === 'POST' && req.url === '/course') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {

            course = JSON.parse(body);

            res.statusCode = 201;
            res.end(JSON.stringify({
                message: "Course created",
                course: course
            }));
        });
    }

    // PUT route - Update course
    else if (req.method === 'PUT' && req.url === '/course') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {

            course = JSON.parse(body);

            res.statusCode = 200;
            res.end(JSON.stringify({
                message: "Course updated",
                course: course
            }));
        });
    }

    // DELETE route - Delete course
    else if (req.method === 'DELETE' && req.url === '/course') {

        course = null;

        res.statusCode = 200;
        res.end(JSON.stringify({
            message: "Course deleted"
        }));
    }

    // Route not found
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
