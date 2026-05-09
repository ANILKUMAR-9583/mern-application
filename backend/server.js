const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/my_database');

const UserSchema = new mongoose.Schema({ name: String });
const UserModel = mongoose.model('User', UserSchema);

app.post('/users', async (req, res) => {
    const newUser = new UserModel(req.body);
    await newUser.save();
    res.json(newUser);
});

app.get('/users', async (req, res) => {
    const users = await UserModel.find();
    res.json(users);
});

app.put('/users/:id', async (req, res) => {
    const updatedUser = await UserModel.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(updatedUser);
});

app.delete('/users/:id', async (req, res) => {
    await UserModel.findByIdAndDelete(req.params.id);
    res.json("User Deleted");
});

app.listen(5000, () => console.log("Backend running on port 5000"));