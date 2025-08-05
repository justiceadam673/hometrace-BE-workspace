import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send(`<html>
    <head>
      <title>HomeTrace BE</title>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </head>
    <body>
        <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            color: #333;
            text-align: center;
            padding: 50px;
        }
        h1 {
            color: #4CAF50;
        }
        p {
            font-size: 1.2em;
        }
            .big {
            font-size: 100px;
            margin: 0;
            padding: 0;
            line-height: 1;
            color: #4CAF50;
        }
        </style>
        <h1 class="big" >👨‍💻</h1>
      <h1>Welcome to HomeTrace Backend Practice Space!</h1>
      <p>This is where we will run the code before transfering it to the backend service for HomeTrace.</p>
    </body>
  </html>`);
});

app.listen(1224, () => {
  console.log("Server is running on port 1224");
});
