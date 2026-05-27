import mongoose from "mongoose";

const FileSchema = new mongoose.Schema({
  projectId: String,
  name: String,
  content: String
});

export default mongoose.model("File", FileSchema);