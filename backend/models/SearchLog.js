import mongoose from "mongoose";

const schema = new mongoose.Schema({
    keyword: String,
    date: { type: Date, default: Date.now }
});

export default mongoose.model("SearchLog", schema);
