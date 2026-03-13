import { Link, useLocation } from "react-router";
import { BookOpenIcon, LayoutDashboardIcon, SparklesIcon, LogOutIcon, UserIcon } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-base-100/80 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className="group flex items-center gap-3 hover:scale-105 transition-transform duration-200"
        >
          <div className="size-10 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent flex items-center justify-center shadow-lg ">
            <SparklesIcon className="size-6 text-white" />
          </div>

          <div className="flex flex-col">
            <span className="font-black text-xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-mono tracking-wider">
              Talent IQ
            </span>
            <span className="text-xs text-base-content/60 font-medium -mt-1">Code Together</span>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          {/* PROBLEMS PAGE LINK */}
          <Link
            to={"/problems"}
            className={`px-4 py-2.5 rounded-lg transition-all duration-200 
              ${
                isActive("/problems")
                  ? "bg-primary text-primary-content"
                  : "hover:bg-base-200 text-base-content/70 hover:text-base-content"
              }
              
              `}
          >
            <div className="flex items-center gap-x-2.5">
              <BookOpenIcon className="size-4" />
              <span className="font-medium hidden sm:inline">Problems</span>
            </div>
          </Link>

          {/* DASHBOARD PAGE LINK */}
          <Link
            to={"/dashboard"}
            className={`px-4 py-2.5 rounded-lg transition-all duration-200 
              ${
                isActive("/dashboard")
                  ? "bg-primary text-primary-content"
                  : "hover:bg-base-200 text-base-content/70 hover:text-base-content"
              }
              
              `}
          >
            <div className="flex items-center gap-x-2.5">
              <LayoutDashboardIcon className="size-4" />
              <span className="font-medium hidden sm:inline">Dashboard</span>
            </div>
          </Link>

          {/* USER DROPDOWN */}
          <div className="dropdown dropdown-end ml-4">
  
            {/* Avatar Trigger */}
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar hover:bg-primary/10 transition duration-200 ease-out"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 
                              flex items-center justify-center 
                              ring-2 ring-primary/20 hover:ring-primary/40 
                              hover:scale-105 transition-all duration-200 overflow-hidden shadow-sm">
                
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user?.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-5 h-5 text-primary opacity-90" />
                )}
              </div>
            </div>

          {/* Dropdown */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[50] p-0 w-64
                      bg-base-100/95 backdrop-blur-xl
                      border border-base-200
                      rounded-2xl shadow-2xl
                      overflow-hidden
                      animate-in fade-in zoom-in-95 duration-150"
          >

            {/* Premium User Header */}
            <div className="px-4 py-4 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-b border-base-200">
              
              <div className="flex items-center gap-3">

                {/* Larger Avatar */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 
                                flex items-center justify-center
                                ring-2 ring-primary/30 shadow-md overflow-hidden">
                  
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt={user?.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-7 h-7 text-primary" />
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  
                  <p className="text-sm font-semibold text-base-content truncate">
                    {user?.name || "Guest User"}
                  </p>

                  <p className="text-xs text-base-content/60 truncate">
                    {user?.email || "No email available"}
                  </p>

                  {user?.badge && (
                    <span className="badge badge-primary badge-xs mt-1 shadow-sm">
                      {user.badge}
                    </span>
                  )}

                </div>

              </div>

            </div>

          {/* Menu Items */}
          <li className="px-2 pt-2">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 rounded-xl px-3 py-2
                        hover:bg-primary/10 active:bg-primary/20
                        hover:translate-x-1 transition-all duration-150"
            >
              <LayoutDashboardIcon className="size-4 opacity-70" />
              Dashboard
            </Link>
          </li>

          <li className="px-2">
            <Link
              to="/profile"
              className="flex items-center gap-3 rounded-xl px-3 py-2
                        hover:bg-primary/10 active:bg-primary/20
                        hover:translate-x-1 transition-all duration-150"
            >
              <UserIcon className="size-4 opacity-70" />
              Profile Settings
            </Link>
          </li>

          {/* Divider */}
          <div className="px-3 py-1">
            <div className="h-px bg-base-200"></div>
          </div>

           {/* Logout */}
             <li className="px-2 pb-2">
              <button
                onClick={logout}
                className="flex items-center gap-3 rounded-xl px-3 py-2
                        text-error
                        hover:bg-error/10 active:bg-error/20
                        hover:translate-x-1
                        transition-all duration-150"
               >
                <LogOutIcon className="size-4 opacity-80" />
                  Logout
                </button>
               </li>

             </ul>

          </div>
        </div>
      </div>
    </nav>

  );
}
export default Navbar;
