import express from "express"
import dotenv from "dotenv"
import rootRouter from "./routes/index.js";

dotenv.config();

const app = express();

const PORT = 5000;

app.use(express.json())

app.get('/', (req, res)=>{
    res.send("Backend Running")
})

app.use('/api',rootRouter)

app.listen(PORT, ()=>{
    console.log(`Server running on PORT ${PORT}`)

})
