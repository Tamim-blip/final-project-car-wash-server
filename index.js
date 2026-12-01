import express from "express"
import cors from "cors"
import 'dotenv/config'


const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.use(cors())


app.get("/", (req, res) => {

    res.send("Hello World")

})

app.listen(PORT , () => {
    console.log("Server in running on port", PORT)
})
