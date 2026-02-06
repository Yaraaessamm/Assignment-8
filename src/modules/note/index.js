import { Router } from "express";
import * as noteController from "./note.controller.js"
const router = Router();

router.post('/', noteController.addNote)
router.patch('/:noteId', noteController.updateNote);
router.put('/replace/:noteId', noteController.replaceNote);
router.patch('/all', noteController.updateAllNotesTitle);
router.delete('/:noteId', noteController.deleteNote);
router.get('/paginate-sort', noteController.getPaginatedNotes);
router.get('/:noteId', noteController.getNoteById);
router.get('/note-by-content', noteController.getNoteByContent);
router.get('/note-with-user', noteController.getNotesWithUser);
router.get('/aggregate', noteController.getNoteAggregate);
router.delete('/', noteController.deleteAllNotes);


export default router;