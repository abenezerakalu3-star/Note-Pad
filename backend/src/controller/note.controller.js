import Note from "../model/note.js";
import mongoose from "mongoose";

const fetchNote = async (req, res) => {
  try {
    const note = await Note.find().sort({ createdAt: -1 });
    res.json({ success: true, data: note });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const fetchOneNote = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.json({ success: false, message: "invalid note id" });
    }
    const note = await Note.findById(id);
    if (!note) {
      return res.json({ success: false, message: "no note found in this id" });
    }
    res.json({ success: true, data: note });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const createNote = async (req, res) => {
  const { title, detail } = req.body;
  try {
    if (!title || !detail) {
      return res.json({
        success: false,
        message: "Title or details field are miss",
      });
    }
    const newNote = new Note({ title, detail });
    await newNote.save();
    res.json({ success: true, message: "Note created successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const updateNote = async (req, res) => {
  const { title, detail } = req.body;
  const { id } = req.params;
  try {
    if (!title || !detail) {
      return res.json({
        success: false,
        message: "Title or details field are miss",
      });
    }
    if (!mongoose.isValidObjectId(id)) {
      return res.json({ success: false, message: "invalid note id" });
    }
    await Note.findByIdAndUpdate(id, { title, detail });
    res.json({ success: true, message: "Note updated  successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const deleteNote = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.json({ success: false, message: "invalid note id" });
    }
    await Note.findByIdAndDelete(id);
    res.json({ success: true, message: "Note deleted  successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export { fetchNote, createNote, updateNote, deleteNote, fetchOneNote };
