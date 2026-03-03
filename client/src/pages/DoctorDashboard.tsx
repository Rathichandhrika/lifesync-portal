import { useNavigate } from "react-router-dom";
import { useAppState } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, Heart, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

const conditionColor = (c: string) => {
  if (c === "Critical") return "bg-critical text-critical-foreground";
  if (c === "Stable") return "bg-warning text-warning-foreground";
  return "bg-success text-success-foreground";
};

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { setRole, appointments } = useAppState();
  const today = new Date().toLocaleDateString();
  const todayAppts = appointments.filter((a) => a.date === today);

  return (
    <div className="min-h-screen bg-background">
      <motion.header
        className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-lg">Life<span className="text-sync-red">Sync</span></span>
            <Badge variant="secondary" className="ml-2"><Stethoscope className="w-3 h-3 mr-1" />Doctor</Badge>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => { setRole(null); navigate("/"); }}>
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </motion.header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-display text-2xl font-bold mb-1">Today's Appointments</h1>
          <p className="text-muted-foreground text-sm mb-8">{today} · {todayAppts.length} appointment(s)</p>
        </motion.div>

        {todayAppts.length === 0 ? (
          <motion.div
            className="text-center py-20 text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            No appointments for today.
          </motion.div>
        ) : (
          <div className="space-y-3">
            {todayAppts.map((a, i) => (
              <motion.div
                key={a.id}
                className="bg-card rounded-xl p-5 border border-border shadow-card flex items-center justify-between gap-4 flex-wrap"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                whileHover={{ scale: 1.01, y: -2 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-primary text-sm">
                    #{a.tokenNumber}
                  </div>
                  <div>
                    <div className="font-semibold">{a.patientName}</div>
                    <div className="text-sm text-muted-foreground">Age {a.age} · {a.department}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${conditionColor(a.condition)}`}>
                    {a.condition}
                  </span>
                  <Badge variant="outline">{a.status}</Badge>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorDashboard;
