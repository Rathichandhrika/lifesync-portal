import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowLeft, CheckCircle2, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const departments = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Emergency"];
const doctorsByDept: Record<string, string[]> = {
  Cardiology: ["Dr. Smith", "Dr. Gupta"],
  Neurology: ["Dr. Patel", "Dr. Kim"],
  Orthopedics: ["Dr. Johnson", "Dr. Lee"],
  Pediatrics: ["Dr. Williams", "Dr. Chen"],
  Emergency: ["Dr. Brown", "Dr. Davis"],
};
const conditions = ["Routine", "Stable", "Critical"] as const;

const BookAppointment = () => {
  const navigate = useNavigate();
  const { addAppointment } = useAppState();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [condition, setCondition] = useState<"Routine" | "Stable" | "Critical" | "">("");
  const [tokenNumber, setTokenNumber] = useState<number | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !department || !doctor || !condition) return;
    const token = addAppointment({
      patientName: name,
      age: parseInt(age),
      department,
      doctor,
      condition: condition as "Routine" | "Stable" | "Critical",
    });
    setTokenNumber(token);
    setShowDialog(true);
  };

  const availableDoctors = department ? doctorsByDept[department] || [] : [];

  const fieldVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: 0.1 + i * 0.08 },
    }),
  };

  return (
    <div className="min-h-screen bg-background">
      <motion.header
        className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-lg">Book Appointment</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-lg mx-auto px-4 py-10">
        <motion.form
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl p-8 shadow-card border border-border space-y-5"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {[
            { label: "Patient Name", content: <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="mt-1.5" required /> },
            { label: "Age", content: <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" className="mt-1.5" required min={1} max={150} /> },
            { label: "Department", content: (
              <Select value={department} onValueChange={(v) => { setDepartment(v); setDoctor(""); }}>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>{departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            )},
            { label: "Doctor", content: (
              <Select value={doctor} onValueChange={setDoctor} disabled={!department}>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select doctor" /></SelectTrigger>
                <SelectContent>{availableDoctors.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            )},
            { label: "Condition", content: (
              <Select value={condition} onValueChange={(v) => setCondition(v as typeof condition)}>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select condition" /></SelectTrigger>
                <SelectContent>{conditions.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            )},
          ].map((field, i) => (
            <motion.div key={field.label} custom={i} variants={fieldVariants} initial="hidden" animate="visible">
              <Label>{field.label}</Label>
              {field.content}
            </motion.div>
          ))}
          <motion.div custom={5} variants={fieldVariants} initial="hidden" animate="visible">
            <Button type="submit" className="w-full h-12 text-base font-semibold rounded-xl">
              Book Appointment
            </Button>
          </motion.div>
        </motion.form>
      </main>

      <Dialog open={showDialog} onOpenChange={(open) => { setShowDialog(open); if (!open) navigate("/dashboard"); }}>
        <DialogContent className="text-center max-w-sm">
          <motion.div
            className="flex flex-col items-center gap-4 py-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
          >
            <motion.div
              className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            >
              <CheckCircle2 className="w-8 h-8 text-success" />
            </motion.div>
            <h2 className="font-display text-xl font-bold">Appointment Booked!</h2>
            <p className="text-muted-foreground">Your appointment has been scheduled successfully.</p>
            <motion.div
              className="bg-accent rounded-xl px-6 py-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="text-sm text-muted-foreground">Token Number</span>
              <div className="font-display text-3xl font-bold text-primary">#{tokenNumber}</div>
            </motion.div>
            <Button onClick={() => { setShowDialog(false); navigate("/dashboard"); }} className="w-full rounded-xl">
              Back to Dashboard
            </Button>
          </motion.div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BookAppointment;
