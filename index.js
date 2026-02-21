// const express = require("express");

// const app = express();

// app.use(express.json())

// app.listen(3000,()=>{
//   console.log("Server running on port 3000")
// })

const express = require("express");
const { mongo, default: mongoose } = require("mongoose");

const app = express();

app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://sharfzaki_db_user:B1dUCi6vq4SmtUjF@cluster0.hvodz05.mongodb.net/notes_db",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const noteSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
});

const Notes = mongoose.model("Note", noteSchema);

app.post("/notes", async (req, res) => {
  try {
    const note = new Notes({
      text: req.body.text,
    });
    await note.save();

    res.json({
      message: "Note added",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

app.get("/notes", async (req, res) => {
  try {
    const notes = await Notes.find();
    res.json(notes);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.delete("/notes/:id", async (req, res) => {
  try {
    await Notes.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json(error);
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
