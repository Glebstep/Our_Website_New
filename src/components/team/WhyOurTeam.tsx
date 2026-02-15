import { motion } from "framer-motion";
import { Shield, Compass, Star } from "lucide-react";

// EDITABLE: Cards content
const cards = [
  {
    icon: Shield,
    title: "Our Strength",
    description:
      "Five complementary disciplines — from engineering to design — united by a shared commitment to excellence and innovation.",
  },
  {
    icon: Compass,
    title: "Our Approach",
    description:
      "Agile methodology with weekly sprints, continuous feedback loops, and data-driven decision-making at every stage.",
  },
  {
    icon: Star,
    title: "Our Added Value",
    description:
      "We bridge the gap between academia and industry, delivering research-backed solutions tailored to real business needs.",
  },
];

const WhyOurTeam = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Our Team?</h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            What sets us apart and how we create value for our partners.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-8 border border-slate-100 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-5">
                <card.icon className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyOurTeam;
