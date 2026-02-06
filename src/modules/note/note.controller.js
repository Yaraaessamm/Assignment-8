import * as noteService from "./note.service.js";
import jwt from "jsonwebtoken";

export const addNote = async (req, res) => {
  try {
    const { token } = req.headers;
    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.addNoteLogic(userId, req.body);
    return res
      .status(result.status)
      .json({ message: result.message, note: result.note });
  } catch (error) {
    return res.status(400).json({
      message: "Validation Error or Server Error",
      error: error.message,
    });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { token } = req.headers;
    const { noteId } = req.params; 

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.updateNoteLogic(noteId, userId, req.body);

    return res.status(result.status).json({
      message: result.message,
      note: result.note,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const replaceNote = async (req, res) => {
  try {
    const { token } = req.headers;
    const { noteId } = req.params;

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.replaceNoteLogic(noteId, userId, req.body);

    return res.status(result.status).json({
      message: result.message,
      note: result.note,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const updateAllNotesTitle = async (req, res) => {
  try {
    const { token } = req.headers;
    const { title } = req.body;

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.updateAllNotesTitleLogic(userId, title);

    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { token } = req.headers;
    const { noteId } = req.params;

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.deleteNoteLogic(noteId, userId);

    return res.status(result.status).json({
      message: result.message,
      note: result.note,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const getPaginatedNotes = async (req, res) => {
  try {
    const { token } = req.headers;
    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.getPaginatedNotesLogic(userId, req.query);

    return res.status(result.status).json(result.notes);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { token } = req.headers;
    const { noteId } = req.params;

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.getNoteByIdLogic(noteId, userId);

    if (result.note) {
      return res.status(result.status).json(result.note);
    }
    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const getNoteByContent = async (req, res) => {
  try {
    const { token } = req.headers;
    const { content } = req.query;

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.getNoteByContentLogic(userId, content);

    if (result.note) {
      return res.status(result.status).json(result.note);
    }
    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const getNotesWithUser = async (req, res) => {
  try {
    const { token } = req.headers;
    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.getNotesWithUserLogic(userId);

    return res.status(result.status).json(result.notes);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const getNoteAggregate = async (req, res) => {
  try {
    const { token } = req.headers;
    const { title } = req.query;

    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.getNoteAggregateLogic(userId, title);

    if (result.note) {
      return res.status(result.status).json(result.note);
    }
    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

export const deleteAllNotes = async (req, res) => {
  try {
    const { token } = req.headers;
    if (!token) return res.status(401).json({ message: "Token is required" });

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await noteService.deleteAllNotesLogic(userId);

    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};