// import { useNavigate } from "react-router";
// import { useAuth } from "../context/AuthContext";
// import { useState } from "react";
// import { useActiveSessions, useCreateSession, useMyRecentSessions } from "../hooks/useSessions";

// import Navbar from "../components/Navbar";
// import WelcomeSection from "../components/WelcomeSection";
// import StatsCards from "../components/StatsCards";
// import ActiveSessions from "../components/ActiveSessions";
// import RecentSessions from "../components/RecentSessions";
// import CreateSessionModal from "../components/CreateSessionModal";

// function DashboardPage() {
//   const navigate = useNavigate();
//   const { user } = useAuth();
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [roomConfig, setRoomConfig] = useState({ problem: "", difficulty: "" });

//   const createSessionMutation = useCreateSession();

//   const { data: activeSessionsData, isLoading: loadingActiveSessions } = useActiveSessions();
//   const { data: recentSessionsData, isLoading: loadingRecentSessions } = useMyRecentSessions();

//   const handleCreateRoom = () => {
//     if (!roomConfig.problem || !roomConfig.difficulty) return;

//     createSessionMutation.mutate(
//       {
//         problem: roomConfig.problem,
//         difficulty: roomConfig.difficulty.toLowerCase(),
//       },
//       {
//         onSuccess: (data) => {
//           setShowCreateModal(false);
//           navigate(`/session/${data.session._id}`);
//         },
//       }
//     );
//   };

//   const activeSessions = activeSessionsData?.sessions || [];
//   const recentSessions = recentSessionsData?.sessions || [];

//   const isUserInSession = (session) => {
//     if (!user?._id) return false;
//     return session.host?._id === user._id || 
//            session.participant?._id === user._id;
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-base-300">
//         <Navbar />
//         <WelcomeSection onCreateSession={() => setShowCreateModal(true)} />

//         {/* Grid layout */}
//         <div className="container mx-auto px-6 pb-16">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//             <StatsCards
//               activeSessionsCount={activeSessions.length}
//               recentSessionsCount={recentSessions.length}
//             />
//             <ActiveSessions
//               sessions={activeSessions}
//               isLoading={loadingActiveSessions}
//               isUserInSession={isUserInSession}
//             />
//           </div>

//           <RecentSessions sessions={recentSessions} isLoading={loadingRecentSessions} />
//         </div>
//       </div>

//       <CreateSessionModal
//         isOpen={showCreateModal}
//         onClose={() => setShowCreateModal(false)}
//         roomConfig={roomConfig}
//         setRoomConfig={setRoomConfig}
//         onCreateRoom={handleCreateRoom}
//         isCreating={createSessionMutation.isPending}
//       />
//     </>
//   );
// }

// export default DashboardPage;

import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useActiveSessions, useCreateSession, useMyRecentSessions } from "../hooks/useSessions";

import Navbar from "../components/Navbar";
import WelcomeSection from "../components/WelcomeSection";
import StatsCards from "../components/StatsCards";
import ActiveSessions from "../components/ActiveSessions";
import RecentSessions from "../components/RecentSessions";
import CreateSessionModal from "../components/CreateSessionModal";

function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [roomConfig, setRoomConfig] = useState({ problem: "", difficulty: "" });

  const createSessionMutation = useCreateSession();

  const { data: activeSessionsData, isLoading: loadingActiveSessions } = useActiveSessions();
  const { data: recentSessionsData, isLoading: loadingRecentSessions } = useMyRecentSessions();

  const handleCreateRoom = () => {
    if (!roomConfig.problem || !roomConfig.difficulty) return;

    createSessionMutation.mutate(
      {
        problem: roomConfig.problem,
        difficulty: roomConfig.difficulty.toLowerCase(),
      },
      {
        onSuccess: (data) => {
          setShowCreateModal(false);
          navigate(`/session/${data.session._id}`);
        },
      }
    );
  };

  const activeSessions = activeSessionsData?.sessions || [];
  const recentSessions = recentSessionsData?.sessions || [];

  const isUserInSession = (session) => {
    if (!user?._id) return false;
    return session.host?._id === user._id ||
      session.participant?._id === user._id;
  };

  return (
    <>
      {/* bg changed: base-300 → base-200 for cleaner look */}
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <WelcomeSection onCreateSession={() => setShowCreateModal(true)} />

        {/* added top border separator + tighter max-width */}
        <div className="border-t border-base-300">
          <div className="max-w-7xl mx-auto px-6 py-8 pb-16">

            {/* Stats + Active Sessions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
              <StatsCards
                activeSessionsCount={activeSessions.length}
                recentSessionsCount={recentSessions.length}
              />
              <ActiveSessions
                sessions={activeSessions}
                isLoading={loadingActiveSessions}
                isUserInSession={isUserInSession}
              />
            </div>

            {/* Recent Sessions — subtle top label */}
            <div>
              <p className="text-xs font-medium text-base-content/40 uppercase tracking-widest mb-3 px-1">
                Recent sessions
              </p>
              <RecentSessions
                sessions={recentSessions}
                isLoading={loadingRecentSessions}
              />
            </div>

          </div>
        </div>
      </div>

      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        roomConfig={roomConfig}
        setRoomConfig={setRoomConfig}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionMutation.isPending}
      />
    </>
  );
}

export default DashboardPage;