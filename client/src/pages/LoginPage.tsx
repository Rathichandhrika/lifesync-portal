import { useState } from "react";
import { useAppState, Role } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Stethoscope, ShieldCheck, User } from "lucide-react";
import { motion } from "framer-motion";

const roles: { value: Role; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: "user", label: "Patient", icon: <User className="w-6 h-6" />, desc: "Book appointments & chat with AI" },
  { value: "doctor", label: "Doctor", icon: <Stethoscope className="w-6 h-6" />, desc: "View today's appointments" },
  { value: "admin", label: "Admin", icon: <ShieldCheck className="w-6 h-6" />, desc: "Manage all appointments" },
];

const LoginPage = () => {
  const [selected, setSelected] = useState<Role | null>(null);
  const { setRole } = useAppState();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!selected) return;
    setRole(selected);
    if (selected === "user") navigate("/dashboard");
    else if (selected === "doctor") navigate("/doctor");
    else navigate("/admin");
  };

  return (
    <div className="min-h-screen gradient-login flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-3"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          <h1 className="font-display text-4xl font-bold text-primary-foreground">
            Life<span className="text-sync-red">Sync</span> ER Portal
          </h1>
          <p className="text-primary-foreground/70 mt-2 text-sm">Emergency Room Management System</p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="bg-card/95 backdrop-blur-xl rounded-2xl p-8 shadow-elevated"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-card-foreground mb-1">Welcome Back</h2>
          <p className="text-muted-foreground text-sm mb-6">Select your role to continue</p>

          <div className="space-y-3">
            {roles.map((r, i) => (
              <motion.button
                key={r.value}
                onClick={() => setSelected(r.value)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-colors duration-200 text-left ${
                  selected === r.value
                    ? "border-primary bg-accent"
                    : "border-border hover:border-primary/40 hover:bg-accent/50"
                }`}
              >
                <motion.div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selected === r.value ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                  }`}
                  animate={selected === r.value ? { rotate: [0, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {r.icon}
                </motion.div>
                <div>
                  <div className="font-semibold text-card-foreground">{r.label}</div>
                  <div className="text-xs text-muted-foreground">{r.desc}</div>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={handleLogin}
              disabled={!selected}
              className="w-full mt-6 h-12 text-base font-semibold rounded-xl"
            >
              Sign In
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
