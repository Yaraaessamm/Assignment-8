import noteModel from "../../DB/models/note.model.js";

export const addNoteLogic = async (userId, data) => {
  const { title, content } = data;

  const newNote = await noteModel.create({
    title,
    content,
    userId,
  });

  return { status: 201, message: "Note created", note: newNote };
};

export const updateNoteLogic = async (noteId, userId, data) => {
  const { title, content } = data;

  
  const note = await noteModel.findById(noteId);

  if (!note) {
    return { status: 404, message: "Note not found" };
  }

  if (note.userId.toString() !== userId) {
    return { status: 403, message: "You are not the owner" };
  }

  const updatedNote = await noteModel.findByIdAndUpdate(
    noteId,
    { title, content },
    { new: true },
  );

  return { status: 200, message: "updated", note: updatedNote };
};


export const replaceNoteLogic = async (noteId, userId, data) => {
    const { title, content } = data;

    const note = await noteModel.findById(noteId);
    if (!note) return { status: 404, message: "Note not found" };
    
    if (note.userId.toString() !== userId) {
        return { status: 403, message: "You are not the owner" };
    }


    const replacedNote = await noteModel.findOneAndReplace(
        { _id: noteId },
        { title, content, userId },
        { new: true }
    );

    return { status: 200, message: "updated", note: replacedNote };
};

export const updateAllNotesTitleLogic = async (userId, newTitle) => {
    const result = await noteModel.updateMany(
        { userId: userId }, 
        { title: newTitle } 
    );

    if (result.matchedCount === 0) {
        return { status: 404, message: "No note found" };
    }

    return { status: 200, message: "All notes updated" };
};

export const deleteNoteLogic = async (noteId, userId) => {
    const note = await noteModel.findById(noteId);

    if (!note) {
        return { status: 404, message: "Note not found" };
    }

    if (note.userId.toString() !== userId) {
        return { status: 403, message: "You are not the owner" };
    }

    await noteModel.findByIdAndDelete(noteId);

    return { 
        status: 200, 
        message: "deleted", 
        note 
    };
};

export const getPaginatedNotesLogic = async (userId, query) => {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 3;
    const skip = (page - 1) * limit;

    const notes = await noteModel.find({ userId })
        .sort({ createdAt: -1 }) 
        .skip(skip)              
        .limit(limit);          

    return { status: 200, notes };
};

export const getNoteByIdLogic = async (noteId, userId) => {
    const note = await noteModel.findById(noteId);

    if (!note) {
        return { status: 404, message: "Note not found" };
    }

    if (note.userId.toString() !== userId) {
        return { status: 403, message: "You are not the owner" };
    }

    return { status: 200, note };
};

export const getNoteByContentLogic = async (userId, content) => {
    const note = await noteModel.findOne({ 
        userId, 
        content: content 
    });

    if (!note) {
        return { status: 404, message: "No note found" };
    }

    return { status: 200, note };
};

export const getNotesWithUserLogic = async (userId) => {
    const notes = await noteModel.find({ userId })
        .populate({
            path: 'userId',      
            select: 'email -_id' 
        })
        .select('title userId createdAt'); 

    return { status: 200, notes };
};

export const getNoteAggregateLogic = async (userId, title) => {
    const notes = await noteModel.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId),
                title: title
            }
        },
        {
            $lookup: {
                from: "users",          
                localField: "userId",
                foreignField: "_id",
                as: "user"            
            }
        },
        {
            $unwind: "$user"
        },
        {
            $project: {
                _id: 0,                 
                title: 1,
                userId: 1,
                createdAt: 1,
                "user.name": 1,
                "user.email": 1
            }
        }
    ]);

    if (notes.length === 0) {
        return { status: 404, message: "No note found" };
    }

    return { status: 200, note: notes[0] };
};

export const deleteAllNotesLogic = async (userId) => {
    const result = await noteModel.deleteMany({ userId });

    return { 
        status: 200, 
        message: "Deleted", 
        deletedCount: result.deletedCount 
    };
};