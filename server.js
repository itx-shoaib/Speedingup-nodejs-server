const express = require("express");
const client = require("./client");
const app = express();

app.get("/", async (req, res) => {
    const dataAvailable = await client.get("todo");
    if (dataAvailable) return res.json(JSON.parse(dataAvailable));

    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await response.json();

    await client.set("todo", JSON.stringify(todos));
    await client.expire("todo", 60);
    res.json(todos);
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});