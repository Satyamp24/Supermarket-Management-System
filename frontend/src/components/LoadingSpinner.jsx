const LoadingSpinner = ({ text = "Loading...", fullScreen = false }) => (
  <div className={`flex items-center justify-center ${fullScreen ? "min-h-screen" : "py-10"}`}>
    <div className="flex flex-col items-center gap-3">
      <span className="loading loading-spinner loading-lg text-primary" />
      <p className="text-sm font-medium text-slate-500">{text}</p>
    </div>
  </div>
);

export default LoadingSpinner;
