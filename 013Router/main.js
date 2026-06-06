import express from "express";
import { severRouter } from "./routes/server.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));


// app.get("/about/:username", (req, res) => {
//   res.send(` <h2> my name is ${req.params.username}.</h2>`);
// });





app.use(severRouter);

app.listen(PORT, () => {
  console.log(` server running on address http://localhost:${PORT}`);
});
