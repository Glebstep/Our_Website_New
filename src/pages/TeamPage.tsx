import TeamNavbar from "@/components/team/TeamNavbar";
import TeamHero from "@/components/team/TeamHero";
import AboutProject from "@/components/team/AboutProject";
import TeamMembers from "@/components/team/TeamMembers";
import SkillsOverview from "@/components/team/SkillsOverview";
import ProjectRoadmap from "@/components/team/ProjectRoadmap";
import TeamMission from "@/components/team/TeamMission";
import WhyOurTeam from "@/components/team/WhyOurTeam";
import TeamContact from "@/components/team/TeamContact";
import TeamFooter from "@/components/team/TeamFooter";

const TeamPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ colorScheme: "light" }}>
      <TeamNavbar />
      <TeamHero />
      <AboutProject />
      <TeamMembers />
      <SkillsOverview />
      <ProjectRoadmap />
      <TeamMission />
      <WhyOurTeam />
      <TeamContact />
      <TeamFooter />
    </div>
  );
};

export default TeamPage;
