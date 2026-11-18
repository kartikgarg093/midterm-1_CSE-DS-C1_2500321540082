const http=require('http');
const PORT=3000;
let course = {
    id: 101,
    courseName: "Data Structures",
    courseCode: "CSE201",
    department: "Computer Science"
};

const server=http.createServer((req,res)=>{
    console.log(`Request Recevied: ${req.method} ${req.url}`);
    res.setHeader("Content-Type","text/plain");
});

server.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});