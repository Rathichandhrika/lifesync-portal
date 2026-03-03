import { useNavigate } from "react-router-dom";
import { useAppState, Appointment } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LogOut, Heart, ShieldCheck } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { motion } from "framer-motion";

const conditionColor = (c: string) => {
  if (c === "Critical") return "bg-critical text-critical-foreground";
  if (c === "Stable") return "bg-warning text-warning-foreground";
  return "bg-success text-success-foreground";
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { setRole, appointments, updateStatus } = useAppState();

  return (
    <div className="min-h-screen bg-background">
      <motion.header
        className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-lg">Life<span className="text-sync-red">Sync</span></span>
            <Badge variant="secondary" className="ml-2"><ShieldCheck className="w-3 h-3 mr-1" />Admin</Badge>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => { setRole(null); navigate("/"); }}>
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </motion.header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-display text-2xl font-bold mb-1">All Appointments</h1>
          <p className="text-muted-foreground text-sm mb-8">{appointments.length} total appointment(s)</p>
        </motion.div>

        {appointments.length === 0 ? (
          <motion.div
            className="text-center py-20 text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            No appointments yet.
          </motion.div>
        ) : (
          <motion.div
            className="bg-card rounded-2xl border border-border shadow-card overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Token</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((a, i) => (
                    <motion.tr
                      key={a.id}
                      className="border-b transition-colors hover:bg-muted/50"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                    >
                      <TableCell className="font-display font-bold text-primary">#{a.tokenNumber}</TableCell>
                      <TableCell className="font-medium">{a.patientName}</TableCell>
                      <TableCell>{a.age}</TableCell>
                      <TableCell>{a.department}</TableCell>
                      <TableCell>{a.doctor}</TableCell>
                      <TableCell>
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${conditionColor(a.condition)}`}>
                          {a.condition}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{a.date}</TableCell>
                      <TableCell>
                        <Select value={a.status} onValueChange={(v) => updateStatus(a.id, v as Appointment["status"])}>
                          <SelectTrigger className="w-[130px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
