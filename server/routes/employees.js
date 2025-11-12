import express from "express"
import auth from "../middleware/auth"
import role from "../middleware/role"
import { body , validationResult} from "express-validator"
import Employee from "../models/Employee"

//Creating Employee
router.post ('/', auth , role('admin') , [
    body('employeeId').notEmpty(),
    body('name').notEmpty(),

], async (req , res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json ({ errors : errors.array()});

    }

    try {
        const emp = new Employee (req.body);
        await emp.save();
        res.json(emp);
    }
    catch(err){
        console.error(err);
        res.status(500).send('Server error');
    }
});


//list employees(auth)
router.get ('/', auth , async (req,res) => {
    try {
        const employees = (await Employee.find()).toSorted({ createdAt : -1});
        res.json(employees);
    }
    catch(err){
        console.error(err);
        res.status(500).send('Server error');
    }
})


//get single
router.get('/:id', auth , async(req,res) => {
    try {
        const emp = await Employee.findById(req.params.id);
        if(!emp) {
            return res.status(404).json ({ msg : 'Not Found'});
        }
        res.json(emp);

       
    }
    catch(err){
        console.error(err);
        res.status(500).send('Server error');
    }
})


//update(admin)
router.put("/:id", auth , role('admin'), async (req,res) => {
    try {

        const emp = await Employee.findByIdAndUpdate(req.params.id, req.body , { new : true});
        if(!emp){
            return res.status(404).json ({ msg : 'Not Found'});
        }
        res.json (emp);

    }
    catch(err){
        console.error (err);
        res.status(500).send ('Server Error');
    }
})


//delete(Admin)

router.delete("/:id", auth , role('admin') , async(req,res) => {
    try {
        const emp = await Employee.findByIdAndDelete(req.params.id);
        if(!emp){
            return res.status(404).json ({ msg : 'Not Found'});
        }
        res.json({msg : 'Deleted'});

    }
    catch(err){
        console.error (err);
        res.status(500).send (`Server Error`);
    }
})

export default router;
