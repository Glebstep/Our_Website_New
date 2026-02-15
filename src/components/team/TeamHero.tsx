import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const TeamHero = () => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Subtle decorative shapes */}
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-56 h-56 rounded-full bg-slate-200/30 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4"
        >
          {/* EDITABLE: Company Name */}
          Company Name
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6"
        >
          {/* EDITABLE: Team Name */}
          Team Alpha
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-lg md:text-xl text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          {/* EDITABLE: Tagline */}
          Multidisciplinary team solving real-world challenges through innovation and collaboration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <a href="#team">
            <Button className="bg-blue-700 hover:bg-blue-800 text-white rounded-lg px-8 py-6 text-base font-semibold shadow-md hover:shadow-lg transition-all">
              Meet the Team
              <ArrowDown className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamHero;
