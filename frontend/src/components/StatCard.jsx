const toneStyles = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  accent: "bg-accent/10 text-accent",
};

const StatCard = ({ title, value, icon, tone = "primary" }) => (
  <div className="card border border-base-300 bg-base-100 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
    <div className="card-body">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className="mt-2 text-3xl font-bold">{value}</h2>
        </div>
        <div className={`rounded-2xl p-4 text-2xl ${toneStyles[tone] || toneStyles.primary}`}>{icon}</div>
      </div>
    </div>
  </div>
);

export default StatCard;
