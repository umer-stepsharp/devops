import express from "express"
import cors from "cors"

const app = express()
app.use(express.json());
app.use(cors(
  {
    // port maping 
    origin : [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      // for production url 
    ],
    credentials : true,
  }
));

// App route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from umer server" });
});

// port binding 0.0.0.0 

const PORT = 4000
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running at http://localhost:${PORT}`)
});