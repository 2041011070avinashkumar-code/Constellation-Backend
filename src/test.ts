import http from "http";

http.createServer((req, res) => res.end("Hello")).listen(5000, () => {
  console.log("Server running on 5000");
});