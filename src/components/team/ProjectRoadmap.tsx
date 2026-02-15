import { motion } from "framer-motion";

// EDITABLE: Roadmap milestones
const milestones = [
  { week: "Week 1", title: "Research", description: "Literature review, stakeholder interviews, and initial data gathering." },
  { week: "Week 2", title: "Problem Definition", description: "Defining scope, requirements analysis, and solution ideation." },
  { week: "Week 3", title: "Development", description: "Prototyping, building core features, and iterative design sprints." },
  { week: "Week 4", title: "Testing & Validation", description: "User testing, performance benchmarking, and feedback integration." },
  { week: "Week 5", title: "Final Presentation", description: "Documentation, final demo, and project handover to partner." },
];

const ProjectRoadmap = () => {
  return (
    <section id="roadmap" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Project Roadmap</h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Our structured approach ensures timely delivery and quality outcomes.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-blue-200" />

          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.week}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start gap-4 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-600 border-4 border-blue-100 z-10" />

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1 block">
                    {milestone.week}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">{milestone.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectRoadmap;
