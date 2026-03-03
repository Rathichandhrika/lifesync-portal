import { useNavigate } from "react-router-dom";
import { useAppState } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { CalendarPlus, Bot, MoreVertical, LogOut, Heart } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";

const UserDashboard = () => {
  const navigate = useNavigate();
  const { setRole } = useAppState();

  return (
    <div className="min-h-screen bg-background">
      <motion.header
        className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-lg">
              Life<span className="text-sync-red">Sync</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate("/departments")}>Departments</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/doctors-list")}>Doctors</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/contact")}>Contact</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => { setRole(null); navigate("/"); }}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </motion.header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="font-display text-3xl font-bold mb-2">Patient Dashboard</h1>
          <p className="text-muted-foreground">How can we help you today?</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
          {[
            { icon: CalendarPlus, title: "Book Appointment", desc: "Schedule a visit", path: "/book" },
            { icon: Bot, title: "AI Assistant", desc: "Get instant help", path: "/ai-chat" },
          ].map((item, i) => (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group bg-card rounded-2xl p-8 shadow-card border border-border hover:shadow-elevated hover:border-primary/30 transition-colors text-center"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
              >
                <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </motion.div>
              <h3 className="font-semibold text-lg text-card-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
            </motion.button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
