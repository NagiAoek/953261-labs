// 953261 mini practice lab test — Questions 2 and 3
import express from "express";
import { bikes } from "./src/data.js";

export const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

// Question 2 (4 points) — GET /api/bikes/2
//   the bike exists → 200, the bike as JSON
//   unknown id      → 404, { error: "No bike with id 99" }   (use the id from the address)
app.get("/api/bikes/:id", (req, res) => {
    const bike = bikes.find((b) => b.id === Number(req.params.id));
    if (!bike) {
        return res.status(404).json({ error: `No bike with id $ {req.params.id}` });;
    }
    res.json(bike);

})

// Question 3a (1 point) — GET /bikes → render views/bikes.ejs with { title: "Our bikes", bikes }

app.get("/bikes", (req, res) => {
    res.render("bikes", { title: "Our bikes", bikes });
});