import { Button } from "@/components/ui/button";
import { NavLink, useNavigate } from "react-router-dom";
import { Trophy, TrendingUp, Code, Home } from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <Code className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold rank-badge">INTELLECTS</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`
            }
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </NavLink>
          
          <div
            onClick={() => {
              if (!localStorage.getItem("token")) {
                navigate("/login");
              } else {
                navigate("/tracker");
              }
            }}
            className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent/50 cursor-pointer"
          >
            <TrendingUp className="h-4 w-4" />
            <span>Performance</span>
          </div>
          
          <div
            onClick={() => {
                navigate("/leaderboard");
            }}
            className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent/50 cursor-pointer"
          >
            <Trophy className="h-4 w-4" />
            <span>Leaderboard</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {localStorage.getItem("token") ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/login");
              }}
            >
              Logout
            </Button>
          ) : (
            <NavLink
              to="/login"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;