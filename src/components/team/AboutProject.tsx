import { motion } from "framer-motion";
import { Target, Zap, Lightbulb, ExternalLink } from "lucide-react";

const highlights = [
  {
    icon: Target,
    title: "Project Goal",
    // EDITABLE: Goal description
    text: "Develop a scalable solution that addresses key industry pain points using modern technologies.",
  },
  {
    icon: Zap,
    title: "Expected Impact",
    // EDITABLE: Impact description
    text: "Improve efficiency by 40% and reduce operational costs for the partner organization.",
  },
  {
    icon: Lightbulb,
    title: "Key Focus",
    // EDITABLE: Focus description
    text: "Human-centered design, data-driven decisions, and sustainable innovation practices.",
  },
];

const AboutProject = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-4">About the Project</h2>
          <p className="text-slate-500 mb-2">
            {/* EDITABLE: Company Name */}
            In partnership with{" "}
            <a
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1"
            >
              {/* EDITABLE: Company name & link */}
              Company Name
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
          <p className="text-slate-500 leading-relaxed">
            {/* EDITABLE: Project description */}
            Our team was assembled to tackle a real-world challenge presented by our industry partner. We combine academic rigor with practical expertise to deliver impactful, innovative solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 rounded-xl p-8 border border-slate-100 hover:border-blue-200 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-blue-700" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutProject;
