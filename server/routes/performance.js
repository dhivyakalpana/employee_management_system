import express from "express"
import Employee from "../models/Employee"
import Performance from "../models/Performance"
import auth from "../middleware/auth"
const router = express.Router();

//To add performance record
router.post ('/' , auth , async (req , res) => {
    try {
        const { employeeId , periodStart , periodEnd , score , rating , feedback , reviewer } = req.body;
        const emp = await Employee.findOne ({ employeeId});
        if(!emp) {
            return res.status(404).json ({ msg : 'Employee not found'});
        }

        const perf = new Performance({
            employee : emp._id,
            periodStart,
            periodEnd,
            score,
            rating,
            feedback,
            reviewer
        });

        await perf.save();
        res.json(perf);
    }
    catch(err){
        console.error(err);
        res.status(500).send ('Server error');
    }
})


//list performance for an employee
router.get ("/:employeeId" , auth , async(req,res) => {
    try {
        const emp = await Employee.findOne ({ employeeId : req.params.employeeId});
        if(!emp){
            return res.status(404).json({ msg : 'Employee not found'});
        }
        const items = await Performance.find({ employee : emp._id }).sort ({ periodEnd : -1});
        res.json(items);
    }

    catch(err){
        console.error (err);
        res.status(500).send('Server error');
    }
});

export default router;
