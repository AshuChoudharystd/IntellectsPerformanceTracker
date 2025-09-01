import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Award, Star, Code, FileText, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const getRankIcon = (rank) => {
  switch (rank) {
    case 1:
      return <Trophy className="h-8 w-8 text-rank-gold" />;
    case 2:
      return <Medal className="h-7 w-7 text-rank-silver" />;
    case 3:
      return <Award className="h-6 w-6 text-rank-bronze" />;
    default:
      return <span className="h-6 w-6 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
  }
};

const getLevelColor = (points) => {
  if (points >= 120) return "bg-performance-excellent text-white";
  if (points >= 70) return "bg-performance-good text-white";
  if (points >= 40) return "bg-performance-average text-white";
  return "bg-muted text-muted-foreground";
};

const getLevelName = (points) => {
  if (points >= 120) return "Expert";
  if (points >= 70) return "Advanced";
  if (points >= 40) return "Intermediate";
  return "Beginner";
};

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);

  const fetchDetails = async () => {
    try {
      const res = await axios.get(`${backendUrl}/performance/leaderboard`, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      const transformedData = res.data.leaderboard.map((user, index) => ({
        id: user.userId,
        name: user.username,
        points: user.points,
        rank: index + 1,
        level: getLevelName(user.points),
        avatar: `https://i.pravatar.cc/150?u=${user.userId}`,
      }));

      setLeaderboard(transformedData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const topThree = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  // Helper component for a podium card to avoid repetition
  const PodiumCard = ({ member }) => (
    <Card className="performance-card w-full max-w-xs mx-auto flex flex-col text-center">
      <CardHeader className="pt-6 pb-2">
        <div className="mx-auto mb-3">{getRankIcon(member.rank)}</div>
        <Avatar className={`w-20 h-20 mx-auto mb-3 border-2 ${member.rank === 1 ? 'border-rank-gold/50' : 'border-primary/20'}`}>
          <AvatarImage src={member.avatar} alt={member.name} />
          <AvatarFallback className="bg-gradient-brand text-white text-lg font-bold">
            {member.name.split(' ').map((n) => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-lg">{member.name}</CardTitle>
        <CardDescription>
          <Badge className={getLevelColor(member.points)}>{member.level}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="text-3xl font-bold text-primary">{member.points}</div>
        <div className="text-sm text-muted-foreground">total points</div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4 animate-fade-in">
        <h1 className="text-4xl font-bold rank-badge">Leaderboard</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Celebrate the top performers in our Intellects community. See how you rank against your peers!
        </p>
      </div>

      {/* --- REVISED TOP 3 PODIUM --- */}
      <div className="flex justify-center w-full md:w-5/6 lg:w-3/4 mx-auto gap-2 md:gap-4 animate-slide-up pb-10">
        {/* Third Place Wrapper (Left) */}
        {topThree[2] && (
          <div className="w-1/3 pt-16 md:pt-24">
            <PodiumCard member={topThree[2]} />
          </div>
        )}

        {/* First Place Wrapper (Center) */}
        {topThree[0] && (
          <div className="w-1/3">
            <div className="intellects-glow animate-glow-pulse rounded-lg">
              <PodiumCard member={topThree[0]} />
            </div>
          </div>
        )}

        {/* Second Place Wrapper (Right) */}
        {topThree[1] && (
          <div className="w-1/3 pt-8 md:pt-12">
            <PodiumCard member={topThree[1]} />
          </div>
        )}
      </div>

      {/* Remaining Members */}
      <Card className="performance-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Full Rankings
          </CardTitle>
          <CardDescription>
            Complete leaderboard showing all active members.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {remaining.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 rounded-lg bg-gradient-accent border border-border/50 hover:bg-muted/50 transition-colors animate-fade-in"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">{getRankIcon(member.rank)}</div>
                  <Avatar className="w-12 h-12 border border-border">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback className="bg-muted">
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="outline" className={`${getLevelColor(member.points)} text-xs`}>
                        {member.level}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-primary">{member.points}</div>
                  <div className="text-xs text-muted-foreground">points</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* (Stats Summary section remains the same) */}
    </div>
  );
};

export default Leaderboard;