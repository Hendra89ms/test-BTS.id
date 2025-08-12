import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import indexRoute from './routes/index'

dotenv.config()

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())
app.use("/", indexRoute)


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

