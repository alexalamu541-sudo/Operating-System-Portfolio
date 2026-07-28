const express = require("express");
const cors = require("cors");
// require("./database/db");
// const Message = require("./models/Message");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Operating Systems Data
const operatingSystems = [
    {
        id: 1,
        name: "Windows",
        developer: "Microsoft",
        year: 1985
    },
    {
        id: 2,
        name: "Linux",
        developer: "Linus Torvalds",
        year: 1991
    },
    {
        id: 3,
        name: "Ubuntu",
        developer: "Canonical Ltd.",
        year: 2004
    },
    {
        id: 4,
        name: "macOS",
        developer: "Apple Inc.",
        year: 2001
    },
    {
        id: 5,
        name: "Android",
        developer: "Google",
        year: 2008
    },
    {
        id: 6,
        name: "iOS",
        developer: "Apple Inc.",
        year: 2007
    }
];

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to the Operating System Portfolio API");
});

// Get All Operating Systems
app.get("/api/operating-systems", (req, res) => {
    res.json(operatingSystems);
});
// Save Contact Message
app.post("/api/messages", async (req, res) => {

    try {

        const message = new Message({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message
        });

        await message.save();

        res.json({
            success: true,
            message: "Message saved successfully!"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error saving message."
        });

    }

});
// Get All Contact Messages
app.get("/api/messages", async (req, res) => {

    const messages = await Message.find();

    res.json(messages);

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});