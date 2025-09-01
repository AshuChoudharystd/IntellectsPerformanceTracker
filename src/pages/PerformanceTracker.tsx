import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Code,
  FileText,
  Trophy,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const activityTypes = [
  {
    value: "coding-challenge",
    label: "Coding Challenge",
    icon: Code,
    score: 5,
  },
  { value: "project", label: "Project Work", icon: Trophy, score: 10 },
  { value: "research", label: "Research Paper", icon: FileText, score: 8 },
  {
    value: "workshop",
    label: "Workshop Attendance",
    icon: TrendingUp,
    score: 3,
  },
];

const PerformanceTracker = () => {
  const [activities, setActivities] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [newActivity, setNewActivity] = useState({
    type: "",
    description: "",
    duration: "",
    date: new Date().toISOString().split("T")[0],
    score: 0,
  });
  const { toast } = useToast();

  const fetchActivities = async () => {
    try {
      const res = await axios.get(`${backendUrl}/performance/getPerformance`, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      // Check if performances array exists and is not empty
      if (res.data.performances && res.data.performances.length > 0) {
        // Also check if Activities exists, defaulting to an empty array if notmon
        setActivities(res.data.performances[0].Activities || []);
        setTotalPoints(res.data.performances[0].points);
      } else {
        // If no performance data, set activities to an empty array
        setActivities([]);
      }
    } catch (error) {
      console.error("Failed to fetch activities:", error);
      // Optionally set to empty array on error too
      setActivities([]);
      toast({
        title: "Error",
        description: "Could not fetch performance data.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [activities]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validate form fields
    if (
      !newActivity.type ||
      !newActivity.description ||
      !newActivity.duration
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // 2. Determine score from selected activity type
    const activityType = activityTypes.find(
      (type) => type.value === newActivity.type
    );
    const score = activityType ? activityType.score : 0;

    // 3. Prepare the data object to send to the backend
    const activityDataToSend = {
      type: activityType?.label || newActivity.type,
      description: newActivity.description,
      duration: Number(newActivity.duration), // Ensure duration is a number
      date: newActivity.date,
      score: score,
    };

    try {
      // 4. POST the single new activity object to the backend
      const res = await axios.post(
        `${backendUrl}/performance/addPerformance`,
        activityDataToSend, // <-- KEY FIX: Send the new activity object directly
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      // 5. If the request is successful, update state with the response from the server
      if (res.data.performance) {
        // The backend returns the entire updated performance document.
        // Use this as the single source of truth, and reverse to show newest first.
        setActivities(res.data.performance.Activities.reverse() || []);
        setTotalPoints(res.data.performance.points);

        // 6. Reset the form for the next entry
        setNewActivity({
          type: "",
          description: "",
          duration: "",
          date: new Date().toISOString().split("T")[0],
          score: 0,
        });

        // 7. Show success toast
        toast({
          title: "Activity Logged!",
          description: `Earned ${score} points for ${activityDataToSend.type}`,
        });
      } else {
        toast({
          title: "Update Failed",
          description: res.data.message || "Could not update performance.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Failed to add activity:", error);
      toast({
        title: "Request Error",
        description: "An error occurred while communicating with the server.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4 animate-fade-in">
        <h1 className="text-4xl font-bold rank-badge">Performance Tracker</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Log your intellectual activities and track your progress within the
          Intellects club.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
        <Card className="performance-card intellects-glow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points</CardTitle>
            <Trophy className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{totalPoints}</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>

        <Card className="performance-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Activities This Month
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activities.length}</div>
            <p className="text-xs text-muted-foreground">
              Across {new Set(activities.map((a) => a.type)).size} categories
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Log New Activity */}
        <Card className="performance-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Log New Activity
            </CardTitle>
            <CardDescription>
              Record your latest intellectual achievement and earn points.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="activity-type">Activity Type</Label>
                <Select
                  value={newActivity.type}
                  onValueChange={(value) =>
                    setNewActivity((prev) => ({ ...prev, type: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select activity type" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    {activityTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          <type.icon className="h-4 w-4" />
                          {type.label} ({type.score} pts/hour)
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what you accomplished..."
                  value={newActivity.description}
                  onChange={(e) =>
                    setNewActivity((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="resize-none"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (hours)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="0.5"
                    step="0.5"
                    placeholder="2.5"
                    value={newActivity.duration}
                    onChange={(e) =>
                      setNewActivity((prev) => ({
                        ...prev,
                        duration: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newActivity.date}
                    onChange={(e) =>
                      setNewActivity((prev) => ({
                        ...prev,
                        date: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <Button type="submit" className="w-full gradient-brand">
                Log Activity
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="performance-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-accent" />
              Recent Activities
            </CardTitle>
            <CardDescription>
              Your latest logged intellectual activities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between p-4 rounded-lg bg-gradient-accent border border-border/50 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className="text-xs">
                        {activity.type}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {activity.date}
                      </span>
                    </div>
                    <p className="text-sm font-medium mb-1">
                      {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.duration}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">
                      +{activity.score}
                    </div>
                    <div className="text-xs text-muted-foreground">points</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PerformanceTracker;
