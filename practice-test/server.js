// Starts the server on port 3000:  npm start.   You do NOT need to edit this file.
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 3000);

app.listen(port, (err) => {
  // Express 5 gives you the error here, for example when the port is already in use.
  if (err) {
    console.error(err.code === "EADDRINUSE" ? `Port ${port} is already in use. Stop the other server with Ctrl + C.` : err.message);
    process.exit(1);
  }
  console.log(`Doi Bike server: http://localhost:${port}`);
});
