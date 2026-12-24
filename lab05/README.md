# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | _Kyaw Swar Htun_ |
| **Nickname** | _Owen_ |
| **Student ID** | _692115505_ |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `items` |
| `/menu?category=drink (or food, dessert)` | `menu.ejs` | `title`, `items` |
| `/menu/:id (e.g. /menu/F01)` | `item.ejs` | `title`, `items` |
| `/about` | `about.ejs` | `title`, `shop` |
## Screenshot

_Take a screenshot of your /menu page: save it as `screenshot.png` in lab05 and it shows here._

![My Kad Café menu page](screenshot.png)

## What I learned today

_How to build pages on the server with Express and EJS using res.render.
How to reuse the head, header and footer on every page with partials and include.
How to use <%= %> to show values safely, and forEach and if inside a template.
How to use req.query to filter the menu and req.params to show one item.
Why the 404 handler must come after all the other routes._

## AI-use statement

_Use claude to help with the coding and errors _
