import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import { Trophy, TrendingUp, Code, Users, Star, Zap, Target, Award } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="space-y-6 animate-fade-in">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              Intellects Performance Hub
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="rank-badge">INTELLECTS</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-medium text-muted-foreground">
              Performance Tracker & Leaderboard
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Track your intellectual achievements, compete with fellow members, and climb the leaderboard. 
              Log coding challenges, projects, research papers, and more to showcase your dedication to excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button 
                size="lg" 
                className="gradient-brand text-lg px-8 py-6"
                onClick={() => {
                  if (!localStorage.getItem("token")) {
                    navigate("/login");
                  } else {
                    navigate("/tracker");
                  }
                }}
              >
                <TrendingUp className="mr-2 h-5 w-5" />
                Start Tracking
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-6"
                onClick={() => {
                    navigate("/leaderboard");
                }}
              >
                <Trophy className="mr-2 h-5 w-5" />
                View Leaderboard
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-slide-up">
          <h3 className="text-3xl font-bold mb-4">How It Works</h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple, effective tracking system designed for intellectual growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="performance-card text-center group hover:scale-105 transition-transform">
            <CardHeader>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Log Activities</CardTitle>
              <CardDescription>
                Record coding challenges, projects, research papers, and workshop attendance
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="performance-card text-center group hover:scale-105 transition-transform">
            <CardHeader>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Zap className="h-8 w-8 text-accent" />
              </div>
              <CardTitle>Earn Points</CardTitle>
              <CardDescription>
                Get rewarded based on activity type and time invested in your learning journey
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="performance-card text-center group hover:scale-105 transition-transform">
            <CardHeader>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-performance-good/10 flex items-center justify-center group-hover:bg-performance-good/20 transition-colors">
                <Award className="h-8 w-8 text-performance-good" />
              </div>
              <CardTitle>Climb Rankings</CardTitle>
              <CardDescription>
                Compete with peers and showcase your dedication on the public leaderboard
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Stats Preview */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 animate-slide-up">
          <Card className="performance-card text-center">
            <CardContent className="pt-6">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">60+</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </CardContent>
          </Card>
          
          <Card className="performance-card text-center">
            <CardContent className="pt-6">
              <Code className="h-8 w-8 mx-auto mb-2 text-accent" />
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm text-muted-foreground">Projects Tracked</div>
            </CardContent>
          </Card>
          
          <Card className="performance-card text-center">
            <CardContent className="pt-6">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-performance-good" />
              <div className="text-2xl font-bold">10</div>
              <div className="text-sm text-muted-foreground">Challenges Solved</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
