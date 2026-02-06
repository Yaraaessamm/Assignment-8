import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "title Is Required "],
      trim: true,
      validate: {
        validator: function (v) {
          return v !== v.toUpperCase();
        },
        message: (props) => {
          `${props.value} cannot be all uppercase`;
        },
      },
    },
    cotent: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const noteModel = mongoose.models.Note || mongoose.model("Note", noteSchema);

export default noteModel