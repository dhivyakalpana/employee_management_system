import dotenv from "dotenv"
import express from "express"
import connectDB from "./config/db"
import cors from "cors"

//To load environment variables
dotenv.config();
const app = express();

//connect to Database
connectDB();

//Middleware
app.use(express.json());
app.use(cors());


//Routes
import authRoutes from "./routes/auth"
import employeeRoutes from "./routes/employees"
import attendanceRoutes from "./routes/attendance"
import performanceRoutes from "./routes/performance"


app.use ('/api/auth', authRoutes);
app.use ('/api/employees', employeeRoutes);
app.use ('/api/attendance', attendanceRoutes);
app.use('/api/performance', performanceRoutes);


//server listen
const PORT = process.env.PORT || 5000;
app.listen (PORT , () => console.log (`Server started on port ${PORT}`));