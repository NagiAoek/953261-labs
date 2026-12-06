# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | _Kyaw Swar Htun_ |
| **Nickname** | _Owen_ |
| **Student ID** | 692115505 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot



![My Kad Café page](screenshot.png)

## What I learned today

_fetch needs await twice because the first one waits for the server's answer (the Response), and the second (res.json()) waits for the body to be read and parsed. fetch does not throw on 404/500, so getJSON checks res.ok and throws HTTP <status> itself. While waiting, my page shows "Loading menu…"; if the request fails it shows a red error message, and the weather box has its own try/catch so the menu still works._

## AI-use statement

_Used Claude to generate and explain the codes that i dont understand so that i could learn_
