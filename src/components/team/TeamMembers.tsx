import { motion } from "framer-motion";
import { Mail, Linkedin, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface TeamMember {
  name: string;
  country: string;
  field: string;
  bio: string;
  competences: string[];
  ects: string;
  email: string;
  linkedin: string;
  cv: string[];
}

// EDITABLE: Replace all placeholder data below
const members: TeamMember[] = [
  {
    name: "Alex Johnson",
    country: "🇺🇸 United States",
    field: "Computer Science",
    bio: "Full-stack developer with experience in cloud architecture and machine learning. Passionate about building scalable solutions that make a difference.",
    competences: ["Python", "React", "AWS", "Machine Learning"],
    ects: "6 ECTS",
    email: "mailto:alex@example.com",
    linkedin: "https://linkedin.com",
    cv: ["BSc Computer Science – MIT (2022)", "Software Engineer Intern – Google (2021)", "Published: 'ML in Production' – IEEE 2023"],
  },
  {
    name: "Maria Santos",
    country: "🇧🇷 Brazil",
    field: "Business Administration",
    bio: "Business strategist focused on market analysis and venture creation. Experienced in startup ecosystems across Latin America.",
    competences: ["Strategy", "Finance", "Market Research", "Pitching"],
    ects: "6 ECTS",
    email: "mailto:maria@example.com",
    linkedin: "https://linkedin.com",
    cv: ["MBA – INSEAD (2023)", "Analyst – McKinsey (2020–2022)", "Founded: EduTech Brasil (2019)"],
  },
  {
    name: "Liam Chen",
    country: "🇨🇳 China",
    field: "Data Science",
    bio: "Data scientist specializing in NLP and predictive analytics. Combines statistical rigor with practical business applications.",
    competences: ["Data Analysis", "NLP", "SQL", "Visualization"],
    ects: "4 ECTS",
    email: "mailto:liam@example.com",
    linkedin: "https://linkedin.com",
    cv: ["MSc Data Science – ETH Zurich (2023)", "Research Assistant – NLP Lab (2022)", "Kaggle Top 5% Contributor"],
  },
  {
    name: "Sophie Müller",
    country: "🇩🇪 Germany",
    field: "UX / Product Design",
    bio: "Human-centered designer with a track record of creating intuitive digital products. Advocates for accessibility and inclusive design.",
    competences: ["Figma", "UX Research", "Prototyping", "Design Systems"],
    ects: "6 ECTS",
    email: "mailto:sophie@example.com",
    linkedin: "https://linkedin.com",
    cv: ["BDes Interaction Design – Bauhaus University (2021)", "UX Lead – SAP (2022–2023)", "Red Dot Award Finalist (2022)"],
  },
  {
    name: "Yuki Tanaka",
    country: "🇯🇵 Japan",
    field: "Electrical Engineering",
    bio: "Hardware-software integration specialist with expertise in IoT systems. Bridges the gap between physical and digital solutions.",
    competences: ["IoT", "Embedded Systems", "C++", "PCB Design"],
    ects: "4 ECTS",
    email: "mailto:yuki@example.com",
    linkedin: "https://linkedin.com",
    cv: ["MEng – University of Tokyo (2023)", "R&D Intern – Sony (2022)", "IEEE Best Paper Award (2023)"],
  },
];

const TeamMembers = () => {
  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Team</h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            A diverse group of professionals bringing unique perspectives and expertise.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                {/* Photo placeholder */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-blue-700">
                  {/* EDITABLE: Replace with <img> tag for real photos */}
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>

                <h3 className="text-lg font-semibold text-slate-900 text-center">{member.name}</h3>
                <p className="text-sm text-slate-400 text-center mb-1">{member.country}</p>
                <p className="text-sm font-medium text-blue-600 text-center mb-3">{member.field}</p>

                <p className="text-sm text-slate-500 leading-relaxed mb-4">{member.bio}</p>

                {/* Competences */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {member.competences.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* ECTS */}
                <p className="text-xs text-slate-400 font-medium mb-4">{member.ects}</p>

                {/* Contact Icons */}
                <div className="flex items-center gap-3 mb-2">
                  <a
                    href={member.email}
                    className="text-slate-400 hover:text-blue-600 transition-colors"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-600 transition-colors"
                    aria-label={`LinkedIn ${member.name}`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                {/* Expandable CV */}
                <Accordion type="single" collapsible className="border-t border-slate-100 mt-2">
                  <AccordionItem value="cv" className="border-b-0">
                    <AccordionTrigger className="text-xs font-medium text-slate-500 hover:text-blue-600 py-3 hover:no-underline">
                      View CV Highlights
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1.5">
                        {member.cv.map((item, idx) => (
                          <li key={idx} className="text-xs text-slate-500 flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;
