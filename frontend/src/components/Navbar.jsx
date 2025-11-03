import { LogOut, MessageSquare, Settings, User } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="bg-base-100 border-b border-base-300 fixed w-full top-0 z-40 backdrop-blur-lg bg-base-100/80 shadow-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left Section: Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 hover:opacity-80 transition-all"
        >
          <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-xl font-semibold tracking-wide">Chatty</h1>
        </Link>

        {/* Right Section: Navigation */}
        <div className="flex items-center gap-4">
          <Link
            to="/settings"
            className="btn btn-sm gap-2 px-4 py-2 hover:bg-base-200 transition-all"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </Link>

          {authUser && (
            <>
              <Link
                to="/profile"
                className="btn btn-sm gap-2 px-4 py-2 hover:bg-base-200 transition-all"
              >
                <User className="size-5" />
                <span className="hidden sm:inline">Profile</span>
              </Link>

              <button
                className="btn btn-sm flex gap-2 px-4 py-2 bg-red-500 text-white hover:bg-red-600 transition-all"
                onClick={logout}
              >
                <LogOut className="size-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
