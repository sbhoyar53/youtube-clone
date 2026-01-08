import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import Header from "../components/Header";

export const AdminDashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  // Mock stats
  const stats = [
    { label: "Total Users", value: "12,456", icon: "👥" },
    { label: "Total Videos", value: "3,891", icon: "🎬" },
    { label: "Total Views", value: "1.2M", icon: "👁️" },
    { label: "Revenue", value: "$45,678", icon: "💰" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}</p>
          </div>
          <Link
            to="/"
            className="px-4 py-2 text-sm hover:bg-secondary rounded-md transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-secondary/30 border border-border rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-secondary/30 border border-border rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { action: "New user registered", time: "2 minutes ago", user: "john@example.com" },
              { action: "Video uploaded", time: "15 minutes ago", user: "creator@example.com" },
              { action: "Comment reported", time: "1 hour ago", user: "user123" },
              { action: "Video removed", time: "3 hours ago", user: "admin@example.com" },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div>
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">by {activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
