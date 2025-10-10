// Naming conventions: models are singular, routers are plural
const mongoose = require("mongoose");

// define data schema object in JSON
const dataSchemaObject = {
    name: {type: String, required:true},
    dueDate: {type: Date},
    course: {type: String, required:true},
    status: {type: String,
            enum: ["TO DO","IN PROGRESS", "DONE"],
            default: "TO DO"
    },
};

// create mongoose schema
let mongooseSchema = new mongoose.Schema(dataSchemaObject);

// create and export mongoose model
module.exports = mongoose.model("Project",mongooseSchema);