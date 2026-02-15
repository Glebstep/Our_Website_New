import { motion } from "framer-motion";
import { Radar, TrendingUp, Target, Zap, BarChart3, Download } from "lucide-react";

const features = [
  {
    icon: Radar,
    title: "Trend Radar",
    description: "Real-time scanning of trending niches across TikTok, YouTube, Amazon, Etsy and more.",
  },
  {
    icon: TrendingUp,
    title: "Market Validation",
    description: "AI-powered scoring from 1–100 on demand, competition, and growth potential.",
  },
  {
    icon: Target,
    title: "Niche Discovery",
    description: "Find underserved markets and high-demand services before they saturate.",
  },
  {
    icon: Zap,
    title: "Action Plans",
    description: "Get step-by-step monetization strategies tailored to each opportunity.",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    description: "Competition analysis, keyword trends, and revenue estimations at a glance.",
  },
  {
    icon: Download,
    title: "Export & Share",
    description: "Download reports as PDF. Save ideas to your personal workspace.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="text-gradient-primary">Find Opportunities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powered by AI that analyzes millions of signals to surface the best business ideas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-glow transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
