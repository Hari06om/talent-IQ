// import { useAuth } from "../context/AuthContext";
// import { ArrowRightIcon, SparklesIcon, ZapIcon } from "lucide-react";

// function WelcomeSection({ onCreateSession }) {
//   const { user } = useAuth();

//   return (
//     <div className="relative overflow-hidden">
//       <div className="relative max-w-7xl mx-auto px-6 py-16">
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
//                 <SparklesIcon className="w-6 h-6 text-white" />
//               </div>
//               <h1 className="text-5xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
//                 Welcome back, {user?.name || "there"}!
//               </h1>
//             </div>
//             <p className="text-xl text-base-content/60 ml-16">
//               Ready to level up your coding skills?
//             </p>
//           </div>
//           <button
//             onClick={onCreateSession}
//             className="group px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-2xl transition-all duration-200 hover:opacity-90"
//           >
//             <div className="flex items-center gap-3 text-white font-bold text-lg">
//               <ZapIcon className="w-6 h-6" />
//               <span>Create Session</span>
//               <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </div>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default WelcomeSection;


import { useAuth } from "../context/AuthContext";
import { ArrowRightIcon, ZapIcon, CodeIcon, UsersIcon, TrendingUpIcon } from "lucide-react";

function WelcomeSection({ onCreateSession }) {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const stats = [
    { icon: CodeIcon, label: "Problems Available", value: "50+" },
    { icon: UsersIcon, label: "Active Now", value: "Live" },
    { icon: TrendingUpIcon, label: "Track Progress", value: "Daily" },
  ];

  return (
    <div className="relative overflow-hidden border-b border-base-300">

      {/* subtle gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between gap-8">

          {/* Left */}
          <div className="flex-1">

            {/* greeting badge */}
            <div className="inline-flex items-center gap-2 bg-base-200 border border-base-300 rounded-full px-3 py-1 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs text-base-content/50 font-medium">{getGreeting()}</span>
            </div>

            <h1 className="text-4xl font-bold text-base-content mb-2 leading-tight">
              {user?.name?.split(" ")[0] || "there"} 👋
            </h1>
            <p className="text-sm text-base-content/40 max-w-sm leading-relaxed">
              Ready to crush your next coding interview? Start a live session or practice solo below.
            </p>

            {/* divider */}
            <div className="w-8 h-0.5 bg-primary/40 rounded-full my-5" />

            {/* mini stats */}
            <div className="flex items-center gap-6">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-base-content leading-none">{value}</p>
                    <p className="text-xs text-base-content/30 mt-0.5">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — CTA card */}
          <div className="flex-shrink-0 w-60">
            <div className="bg-base-200 border border-base-300 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1">
                <ZapIcon className="w-4 h-4 text-primary" />
                <p className="text-sm font-semibold text-base-content">Start interviewing</p>
              </div>
              <p className="text-xs text-base-content/40 mb-4 leading-relaxed">
                Create a room and invite someone to join your live session.
              </p>
              <button
                onClick={onCreateSession}
                className="group w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-content font-semibold text-sm px-4 py-2.5 rounded-xl transition-all duration-200 active:scale-95"
              >
                <span>Create Session</span>
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <p className="text-xs text-base-content/25 text-center mt-3">
                Rooms are locked to 2 participants
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default WelcomeSection;