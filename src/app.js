const express = require('express');
const connectDB = require('./config/database');
const User = require('../src/models/users');
const { validateSignupData } = require('../src/utils/validation');
const bcrypt = require('bcryptjs');
const app = express();
app.use(express.json());


app.post("/signup", async (req, res) => {
    // Handle signup logic here
    try {
        const passwordhash = await bcrypt.hash(req.body.password, 10);
        const userObj = {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: passwordhash,
            gender: req.body.gender,
            age: req.body.age
        }
        validateSignupData(req.body);
        const user = new User(userObj);
        await user.save();
        res.send("User created successfully");
    } catch (error) {
        console.error(error);
        res.status(400).send("Error creating user " + error.message);
    }
});
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).send("User not found");
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).send("Invalid credentials");
        }
        res.send("Login successful");
    } catch (error) {
        console.error(error);
        res.status(400).send("Error logging in " + error.message);
    }
})
app.get('/user', async (req, res) => {
    try {
        const userEmail = req.body.email;
        const user = await User.findOne({ email: userEmail });
        if (!user) {
            return res.status(404).send("User not found");
        }
        res.send(user).status(200);
    } catch (error) {
        console.error(error);
        res.status(400).send("Error fetching users" + error.message);
    }
})

app.delete('/user', async (req, res) => {
    try {
        const userEmail = req.body.email;
        const user = await User.findOneAndDelete({ email: userEmail });
        if (!user) {
            return res.status(404).send("User not found");
        }
        res.send("User deleted successfully").status(200);
    } catch (error) {
        console.error(error);
        res.status(400).send("Error deleting user" + error.message);
    }
})

app.put('/user', async (req, res) => {
    try {
        const userEmail = req.body.email;
        const { firstName, lastName } = req.body;
        const user = await User.findOneAndUpdate({ email: userEmail }, { firstName, lastName });
        if (!user) {
            return res.status(404).send("User not found");
        }
        res.send("User updated successfully").status(200);
    } catch (error) {
        console.error(error);
        res.status(400).send("Error updating user" + error.message);
    }
})

connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

