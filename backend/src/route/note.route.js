import {Router} from "express"
import { createNote, deleteNote, fetchNote, fetchOneNote, updateNote } from "../controller/note.controller.js"

const noteRoute = Router()

noteRoute.get("/",fetchNote)
noteRoute.get("/:id",fetchOneNote)
noteRoute.post("/",createNote)
noteRoute.put("/:id",updateNote)
noteRoute.delete("/:id",deleteNote)


export default noteRoute