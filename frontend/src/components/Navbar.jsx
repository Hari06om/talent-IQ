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
          {/* <div className="dropdown dropdown-end ml-4">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full bg-primary/10 flex items-center justify-center">
                {user?.profileImage ? (
                  <img src={user.profileImage} alt={user.name} />
                ) : (
                  <UserIcon className="size-5 text-primary" />
                )}
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-box w-52 border border-primary/20"
            >
              <li className="menu-title">
                <span className="text-xs">{user?.name}</span>
                <span className="text-xs text-base-content/60">{user?.email}</span>
              </li>
              <li>
                <Link to="/dashboard">
                  <LayoutDashboardIcon className="size-4" />
                  Dashboard
                </Link>
              </li>
              <li>
                <button onClick={logout} className="text-error">
                  <LogOutIcon className="size-4" />
                  Logout
                </button>
              </li>
            </ul>
          </div> */}
                 <div className="dropdown dropdown-end ml-4">
  <div 
    tabIndex={0} 
    role="button" 
    className="btn btn-ghost btn-circle avatar hover:bg-primary/5 transition-colors"
  >
    <div className="w-10 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/20 hover:ring-primary/40 transition-all">
      {user?.profileImage ? (
        <img 
          src={user.profileImage} 
          alt={user.name}
          className="w-full h-full object-cover rounded-full" 
        />
      ) : (
        <UserIcon className="size-5 text-primary" />
      )}
    </div>
  </div>
  
  <ul
    tabIndex={0}
    className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-100 rounded-2xl w-64 border border-primary/20 backdrop-blur-sm"
  >
    {/* User Info Header */}
    <li className="menu-title px-4 pt-3 pb-2 border-b border-base-200/50 mb-2">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/20">
          {user?.profileImage ? (
            <img 
              src={user.profileImage} 
              alt={user.name}
              className="w-full h-full object-cover rounded-full" 
            />
          ) : (
            <UserIcon className="size-6 text-primary" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-base-content truncate">
            {user?.name}
          </p>
          <p className="text-xs text-base-content/60 truncate">
            {user?.email}
          </p>
        </div>
      </div>
      {user?.badge && (
        <div className="mt-2">
          <span className="badge badge-primary badge-sm">
            {user.badge}
          </span>
        </div>
      )}
    </li>

    {/* Menu Items */}
    <li>
      <Link 
        to="/dashboard"
        className="rounded-lg hover:bg-primary/10 active:bg-primary/20"
      >
        <LayoutDashboardIcon className="size-4" />
        Dashboard
      </Link>
    </li>
    
    <li>
      <Link 
        to="/profile"
        className="rounded-lg hover:bg-primary/10 active:bg-primary/20"
      >
        <UserIcon className="size-4" />
        Profile Settings
      </Link>
    </li>

    {/* Divider */}
    <div className="divider my-1"></div>

    {/* Logout */}
    <li>
      <button 
        onClick={logout} 
        className="text-error hover:bg-error/10 active:bg-error/20 rounded-lg"
      >
        <LogOutIcon className="size-4" />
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
