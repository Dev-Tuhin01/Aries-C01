import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  name: String
});

export default mongoose.model("Project", ProjectSchema);