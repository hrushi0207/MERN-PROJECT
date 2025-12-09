import express from "express";
import notesRoutes from "./routes/notesRoute";

const app = express();

app.use("/api/notes", notesRoutes);

app.listen(5001, () => {
  console.log("server running on 5001");
});
