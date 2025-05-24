const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// choton8569
// RHqZu5vHy87QiBuD

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.69gn8yn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();

        // Connect to the "recipeDB" database and access its "movies" collection
        const recipeCollection = client.db("recipeDB").collection("recipes")
        const userCollection = client.db("recipeDB").collection("users")

        // APIS
        // User Authentication
        // Add a new user
        app.post('/users', async (req, res) => {
            const userProfile = req.body
            const result = await userCollection.insertOne(userProfile)
            res.send(result)
        })

        // Retrieve All Users Data
        app.get('/users', async (req, res) => {
            const result = await userCollection.find().toArray()

            res.send(result)
        })

        // Retrieve Individual User
        app.get('/users/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await userCollection.findOne(query)
            res.send(result)
        })

        // Recipe Management
        // Adds a new recipe
        app.post('/addrecipe', async (req, res) => {
            const newRecipe = req.body
            const result = await recipeCollection.insertOne(newRecipe)
            res.send(result)
        })

        // Retrieves all recipes
        app.get('/allrecipes', async (req, res) => {

            const result = await recipeCollection.find().toArray()

            res.send(result)
        })

        // Retrieves a specific recipe based on ID
        app.get('/allrecipes/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await recipeCollection.findOne(query)
            res.send(result)
        })

        // Updates a recipe
        app.put('/updateRecipe/:id', async (req, res) => {
            const id = req.params.id
            const filter = { _id: new ObjectId(id) }
            const options = { upsert: true }
            const updatedRecipe = req.body

            const updateDoc = {
                $set: updatedRecipe
            }

            const result = await recipeCollection.updateOne(filter, updateDoc, options)

            res.send(result)
        })
        // Deletes a recipe
        app.delete('/myrecipes/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) };
            const result = await recipeCollection.deleteOne(query);

            res.send(result)
        })

        // Recipe Filtering
        app.get('/toprecipes', async (req, res) => {

            // const query = sort({ likes: -1 }).limit(6);
            const recipes = await recipeCollection.find().sort({ likes: -1 }).limit(6).toArray();
            res.send(recipes)
        })

        // User-specific Recipies (Used POST method to receive email for filtering)
        app.post('/myrecipes/', async (req, res) => {
            const email = req.body.email
            const query = { email: email };
            const recipes = await recipeCollection.find(query).toArray();
            res.send(recipes)
        })

        // Likes


        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send("Recipe Server Started!")
})

app.listen(port, () => {
    console.log(`Recipe server is running on port: ${port}`)
})

