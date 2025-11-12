import mongoose from "mongoose"

const EmployeeSchema = new mongoose.Schema ({
    employeeId : { type : String , required: true , unique : true},
    name : { type : String , required: true},
    department : { type : String , required : true},
    designation : { type : String , required: true},
    joiningDate : { type : String},
    email : { type : String},
    phone : { type : String },
    meta : Object

}, { timestamps : true});

export default mongoose.model ("Employee", EmployeeSchema);