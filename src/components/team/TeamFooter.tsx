const TeamFooter = () => {
  return (
    <footer className="py-8 border-t border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* EDITABLE: Team/Company name */}
        <p className="text-sm font-semibold text-slate-700">Team Alpha</p>
        <p className="text-xs text-slate-400">
          {/* EDITABLE: Footer text */}
          © 2026 Team Alpha — Academic Project. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default TeamFooter;
