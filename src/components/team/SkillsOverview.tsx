import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Check } from "lucide-react";

// EDITABLE: Skill categories and tags
const categories = [
  { name: "Technical", skills: ["Python", "React", "AWS", "C++", "IoT"] },
  { name: "Research", skills: ["NLP", "Data Analysis", "Literature Review", "Surveys"] },
  { name: "Business", skills: ["Strategy", "Finance", "Pitching", "Market Research"] },
  { name: "Design", skills: ["Figma", "UX Research", "Prototyping", "Design Systems"] },
  { name: "Data", skills: ["SQL", "Visualization", "Machine Learning", "Statistics"] },
  { name: "Communication", skills: ["Presentation", "Technical Writing", "Teamwork", "Leadership"] },
];

// EDITABLE: Skill matrix (team members vs skills)
const matrixMembers = ["Alex", "Maria", "Liam", "Sophie", "Yuki"];
const matrixSkills = [
  { skill: "Python", members: [true, false, true, false, false] },
  { skill: "React", members: [true, false, false, false, false] },
  { skill: "Strategy", members: [false, true, false, false, false] },
  { skill: "UX Research", members: [false, false, false, true, false] },
  { skill: "Data Analysis", members: [true, false, true, false, false] },
  { skill: "IoT", members: [false, false, false, false, true] },
  { skill: "Pitching", members: [false, true, false, false, false] },
  { skill: "Figma", members: [false, false, false, true, false] },
  { skill: "NLP", members: [false, false, true, false, false] },
  { skill: "C++", members: [false, false, false, false, true] },
];

const SkillsOverview = () => {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Team Skills Overview</h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Our combined expertise spans across six key domains.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-100"
            >
              <h3 className="font-semibold text-slate-900 mb-3">{cat.name}</h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-white text-slate-600 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-slate-900 mb-6 text-center">Skill Matrix</h3>
          <div className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-200">
                  <TableHead className="text-slate-700 font-semibold">Skill</TableHead>
                  {matrixMembers.map((name) => (
                    <TableHead key={name} className="text-center text-slate-700 font-semibold">
                      {name}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {matrixSkills.map((row) => (
                  <TableRow key={row.skill} className="border-slate-100 hover:bg-slate-100/50">
                    <TableCell className="font-medium text-slate-700">{row.skill}</TableCell>
                    {row.members.map((has, idx) => (
                      <TableCell key={idx} className="text-center">
                        {has ? (
                          <Check className="w-4 h-4 text-blue-600 mx-auto" />
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsOverview;
