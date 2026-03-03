import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// ===== USER MODEL =====
const UserSchema = new mongoose.Schema({
  name:String,
  email:{ type:String, unique:true },
  password:String,
  role:String
});
const User = mongoose.model("User",UserSchema);

// ===== LOGIN =====
app.post("/api/auth/login", async(req,res)=>{
  const { email,password } = req.body;

  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ message:"User not found" });

  const valid = await bcrypt.compare(password,user.password);
  if(!valid) return res.status(400).json({ message:"Invalid password" });

  const token = jwt.sign(
    { id:user._id, role:user.role },
    process.env.JWT_SECRET,
    { expiresIn:"1d" }
  );

  res.json({ token, role:user.role });
});

// ===== REGISTER (for first time only) =====
app.post("/api/auth/register", async(req,res)=>{
  if(!req.body){
    return res.status(400).json({ message:"No data received" });
  }

  const { name,email,password,role } = req.body;

  if(!name || !email || !password || !role){
    return res.status(400).json({ message:"All fields required" });
  }

  const hashed = await bcrypt.hash(password,10);

  await User.create({
    name,email,password:hashed,role
  });

  res.json({ message:"User Created" });
});

// ===== APPOINTMENT =====
const AppointmentSchema = new mongoose.Schema({
  patientName:String,
  age:Number,
  department:String,
  doctor:String,
  condition:String,
  token:String,
  createdAt:{ type:Date, default:Date.now }
});
const Appointment = mongoose.model("Appointment",AppointmentSchema);

app.post("/api/appointments", async(req,res)=>{
  const count = await Appointment.countDocuments();
  const token = `ER2026-${String(count+1).padStart(3,"0")}`;

  const appointment = await Appointment.create({
    ...req.body,
    token
  });

  res.json({ message:"Booked Successfully", token });
});

app.get("/api/appointments", async(req,res)=>{
  const data = await Appointment.find().sort({ createdAt:1 });
  res.json(data);
});

app.listen(5000, ()=>console.log("Server running on 5000"));