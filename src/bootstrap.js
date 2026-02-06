import express from "express";
import CheckConnectionDB from "./DB/connectionDB.js";
import userRouter from './modules/user/index.js'
import noteRouter from "./modules/note/index.js"
const app = express();
const port = 3000;

export const bootstartp = () => {
    CheckConnectionDB()

    app.use(express.json())


    app.use("/users" , userRouter)
    app.use("/notes" , noteRouter)
  
    app.get("/", (req, res, next) => {
    res.status(200).json({ Message: "Done" });
  });

  app.listen(port, () => {
    console.log(`Server is funning on Port :::${port}`);
  });
};

export default bootstartp;