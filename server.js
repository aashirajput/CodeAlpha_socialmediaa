const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

const uri = "mongodb://aashisingh9481_db_user:kQr0HhG4i1ah6FBe@ac-bkutidg-shard-00-00.mpanru2.mongodb.net:27017,ac-bkutidg-shard-00-01.mpanru2.mongodb.net:27017,ac-bkutidg-shard-00-02.mpanru2.mongodb.net:27017/?ssl=true&replicaSet=atlas-yxp3lh-shard-0&authSource=admin&appName=Cluster0";


const client = new MongoClient(uri);
async function connectDB() {
    try {
        await client.connect();
        console.log("MongoDB Connected Successfully!");

        const db = client.db("socialmedia");
        app.post("/register", async (req, res) => {

    await db.collection("users").insertOne({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    });

    res.send("Registration Successful");
});
app.post("/login", async (req, res) => {

    const user = await db.collection("users").findOne({
        email: req.body.email,
        password: req.body.password
    });

    if (user) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }

});
app.post("/createPost", async (req, res) => {

    await db.collection("posts").insertOne({
        username: req.body.username,
        content: req.body.content,
        date: new Date()
    });

    res.send("Post Added Successfully");
});
app.get("/posts", async (req, res) => {

    const posts = await db.collection("posts").find().toArray();

    res.json(posts);

});
        app.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        });

    } catch (error) {
        console.error(error);
    }
}

connectDB();
app.delete("/deletePost/:id", async (req, res) => {

    const { ObjectId } = require("mongodb");

    await db.collection("posts").deleteOne({
        _id: new ObjectId(req.params.id)
    });

    res.send("Deleted");

});