import mongoose from "mongoose"
const performanceSchema = new mongoose.Schema ({
    employee : { type : mongoose.Schema.Types.ObjectId, ref : 'Employee', required: true},
    periodStart : { type : Date},
    periodEnd : { type : Date },
    score : { type : Number},
    rating : {type : String , enum : ['A', 'B','C','D']},
    feedback : { type : String },
    reviewer : { type : String},
}, { timestamps : true});

export default mongoose.model('Performance', performanceSchema);
