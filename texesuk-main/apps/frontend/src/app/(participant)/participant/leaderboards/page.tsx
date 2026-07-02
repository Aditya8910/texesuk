"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { participantApi } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export default function LeaderboardsPage() {
  const { user } = useAuth();
  const userFullName = user ? `${user.firstName} ${user.lastName}` : "";

  const [selectedHackId, setSelectedHackId] = useState("");

  // Queries
  const { data: hackathons = [], isLoading: isHackLoading } = useQuery({
    queryKey: ["hackathons"],
    queryFn: () => participantApi.getHackathons(),
  });

  const { data: leaderboard = [], isLoading: isLeaderboardLoading } = useQuery({
    queryKey: ["leaderboard", selectedHackId],
    queryFn: () => participantApi.getLeaderboard(selectedHackId),
    enabled: !!selectedHackId,
  });

  // Set default hackathon selection
  useEffect(() => {
    if (hackathons.length > 0 && !selectedHackId) {
      setSelectedHackId(hackathons[0].id);
    }
  }, [hackathons, selectedHackId]);

  const isLoading = isHackLoading || (isLeaderboardLoading && !!selectedHackId);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">Global Leaderboard</h1>
          <p className="text-slate-500 text-sm">
            Monitor scores, compare performance milestones, and track rank standings.
          </p>
        </div>

        {/* Dropdown Selector */}
        {hackathons.length > 0 && (
          <div className="w-full sm:w-72">
            <select
              value={selectedHackId}
              onChange={(e) => setSelectedHackId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold shadow-sm text-slate-700 cursor-pointer"
            >
              {hackathons.map((h) => (
                <option key={h.id} value={h.id}>
                  🏆 {h.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : leaderboard.length > 0 ? (
        <div className="space-y-6">
          {/* Top 3 podium display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-4">
            {/* 2nd Place */}
            {leaderboard[1] && (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center order-2 md:order-1 h-[200px] flex flex-col justify-center items-center relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-300" />
                <span className="text-sm font-bold text-slate-400">2nd Place</span>
                <h4 className="font-extrabold text-slate-800 text-base mt-2">{leaderboard[1].name}</h4>
                <p className="text-xs text-slate-500">{leaderboard[1].teamName || "Individual"}</p>
                <span className="mt-3 text-2xl font-black text-slate-700">{leaderboard[1].score} pts</span>
              </div>
            )}

            {/* 1st Place */}
            {leaderboard[0] && (
              <div className="bg-gradient-to-b from-yellow-50/30 to-white border-2 border-yellow-300 rounded-2xl p-6 text-center order-1 md:order-2 h-[230px] flex flex-col justify-center items-center relative overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="absolute top-0 left-0 right-0 h-2 bg-yellow-400" />
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-lg mb-2">👑</div>
                <span className="text-xs font-extrabold text-yellow-600 tracking-wider uppercase">Champion</span>
                <h4 className="font-black text-slate-800 text-lg mt-1">{leaderboard[0].name}</h4>
                <p className="text-xs text-slate-500">{leaderboard[0].teamName || "Individual"}</p>
                <span className="mt-3 text-3xl font-black text-yellow-600">{leaderboard[0].score} pts</span>
              </div>
            )}

            {/* 3rd Place */}
            {leaderboard[2] && (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center order-3 md:order-3 h-[180px] flex flex-col justify-center items-center relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-600/30" />
                <span className="text-sm font-bold text-amber-700/50">3rd Place</span>
                <h4 className="font-bold text-slate-800 text-base mt-2">{leaderboard[2].name}</h4>
                <p className="text-xs text-slate-500">{leaderboard[2].teamName || "Individual"}</p>
                <span className="mt-3 text-xl font-black text-slate-600">{leaderboard[2].score} pts</span>
              </div>
            )}
          </div>

          {/* Standings table */}
          <Card className="border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6 w-20">Rank</th>
                    <th className="py-4 px-6">Participant</th>
                    <th className="py-4 px-6">Team Group</th>
                    <th className="py-4 px-6 text-right">Verification Score</th>
                    <th className="py-4 px-6 w-32 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {leaderboard.map((entry) => {
                    const isCurrentUser = entry.name === userFullName;

                    return (
                      <tr
                        key={entry.rank}
                        className={`transition-colors ${
                          isCurrentUser
                            ? "bg-blue-50/50 hover:bg-blue-50 font-bold border-y border-blue-100 text-blue-900"
                            : "hover:bg-slate-50/50 text-slate-700"
                        }`}
                      >
                        <td className="py-4 px-6 font-bold">
                          <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                            entry.rank === 1 ? "bg-yellow-100 text-yellow-800 font-extrabold" :
                            entry.rank === 2 ? "bg-slate-200 text-slate-800 font-extrabold" :
                            entry.rank === 3 ? "bg-amber-100 text-amber-900 font-extrabold" :
                            "text-slate-500"
                          }`}>
                            {entry.rank}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                              isCurrentUser ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                            }`}>
                              {entry.name[0]}
                            </div>
                            <div>
                              <span>{entry.name}</span>
                              {isCurrentUser && (
                                <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded ml-2 uppercase font-extrabold">
                                  You
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-500">
                          {entry.teamName || <span className="italic text-slate-400">Individual</span>}
                        </td>
                        <td className="py-4 px-6 text-right font-mono font-bold text-slate-800">
                          {entry.score}%
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                            {entry.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      ) : (
        <Card className="border border-dashed border-slate-300">
          <CardContent className="p-12 text-center space-y-3">
            <span className="text-slate-300 text-4xl block">📊</span>
            <h4 className="font-bold text-slate-800 text-sm">Leaderboard Empty</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              No participants have submitted and completed assessments for this challenge yet. Be the first to submit!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
