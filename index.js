import express from "express";
import mongoose from 'mongoose';
import productRoute from "./routes/product.route.js"

const app = express()

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.listen(3000, () => {
    console.log("Server is runing on port 3000")
})

// routes
app.use("/api/products", productRoute)


app.get("/", (req, res) => {
    res.send("Hello from Node Api Server")
})


mongoose.connect("mongodb+srv://kshitijsharma1152004_db_user:tYyTLLD5m9tpUBLl@backenddb.obfgwxb.mongodb.net/?retryWrites=true&w=majority&appName=BackendDB")
    .then(() => {
        console.log("Connected to database!")
    })
    .catch((error) => {
        console.log("Connection Failed!", error)
    })