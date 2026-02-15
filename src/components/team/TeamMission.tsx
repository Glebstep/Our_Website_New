import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TeamMission = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Quote className="w-8 h-8 text-blue-200 mx-auto mb-6" />
          <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed mb-6">
            {/* EDITABLE: Mission statement */}
            "We believe interdisciplinary collaboration creates sustainable and innovative solutions. By combining diverse expertise with shared purpose, we deliver results that make a lasting impact."
          </p>
          <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
            — Our Team Mission
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamMission;
