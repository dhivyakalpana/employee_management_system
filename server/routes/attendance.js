import express from "express"
import auth from "../middleware/auth"
import authorize from "../middleware/role"
import Attendance from "../models/Attendance"
import Employee from "../models/Employee"

router.post('/', auth , async (req ,res) => {
    try {
        const { employeeId , date , checkIn , checkOut , status , notes} = req.body;
        const emp = await Employee.findOne ({ employeeId });
        if(!emp) {
            return res.status(404).json ({ msg : 'Employee not found'});

        }

        const attDate = date ? new Date(date).setHours(0,0,0,0) : new Date().setHours(0,0,0,0);
        let attendance = await Attendance.findOne({ employee : emp._id , date : attDate});

        if (attendance) {
            attendance.checkIn = checkIn || attendance.checkIn ;
            attendance.checkOut = checkOut || attendance.checkOut;
            attendance.status = status || attendance.status;
            attendance.notes = notes || attendance.notes;
            await attendance.save();
        }

        else {
            attendance = new Attendance({
                employee : emp._id,
                date : attDate,
                checkIn,
                checkOut,
                status : status || 'present',
                notes
            });

            await attendance.save();
        }

        res.json(attendance);
    }

    catch(err) {
        console.error(err);
        res.status(500).send('Server error');
    }

});


//list attendance by employeeID (auth)
router.get ("/:employeeId", auth , async (req,res) => {
    try {
        const emp = await Employee.findOne ({ employeeId : req.params.employeeId});
        if(!emp) {
            return res.status(404).json ({ msg : 'Employee not Found'});
        }

        const items = await Attendance.find ({ employee : emp._id}).sort ({ date : -1});
        res.json(items);


    }
    catch(err){
        console.error(err);
        res.status(500).send ('Server error');
    }
})


export default router;