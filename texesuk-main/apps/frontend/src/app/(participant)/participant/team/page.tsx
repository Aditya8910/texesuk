"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { participantApi } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";

export default function TeamHubPage() {
  const { user } = useAuth();
  const userId = user?.id || "";
  const queryClient = useQueryClient();

  const [selectedHackathonId, setSelectedHackathonId] = useState("");
  const [teamName, setTeamName] = useState("");
  const [memberInput, setMemberInput] = useState("");
  const [members, setMembers] = useState<string[]>([]);
  const [teamCodeInput, setTeamCodeInput] = useState("");
  const [activeMode, setActiveMode] = useState<"create" | "join">("create");

  // Queries
  const { data: registrations = [], isLoading: isRegLoading } = useQuery({
    queryKey: ["participant", "registrations", userId],
    queryFn: () => participantApi.getRegistrations(userId),
    enabled: !!userId,
  });

  const { data: hackathons = [], isLoading: isHackLoading } = useQuery({
    queryKey: ["hackathons"],
    queryFn: () => participantApi.getHackathons(),
  });

  // Mutation
  const registerTeamMutation = useMutation({
    mutationFn: ({ hackathonId, teamName, members }: { hackathonId: string; teamName: string; members: string[] }) =>
      participantApi.registerTeam(userId, hackathonId, teamName, members),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participant", "registrations", userId] });
      setTeamName("");
      setMembers([]);
      setMemberInput("");
      setTeamCodeInput("");
    },
  });

  const isLoading = isRegLoading || isHackLoading;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  // Filter hackathons user actually joined
  const joinedHackathons = hackathons.filter((h) =>
    registrations.some((r) => r.hackathonId === h.id)
  );

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (memberInput.trim() && !members.includes(memberInput.trim())) {
      setMembers([...members, memberInput.trim()]);
      setMemberInput("");
    }
  };

  const handleRemoveMember = (idx: number) => {
    setMembers(members.filter((_, i) => i !== idx));
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHackathonId || !teamName.trim()) return;
    registerTeamMutation.mutate({
      hackathonId: selectedHackathonId,
      teamName: teamName.trim(),
      members,
    });
  };

  const handleJoinTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHackathonId || !teamCodeInput.trim()) return;
    // Simulate joining team by code
    registerTeamMutation.mutate({
      hackathonId: selectedHackathonId,
      teamName: `Team Alpha (Code: ${teamCodeInput})`,
      members: ["Inviter User"],
    });
  };

  // Find if user already has a team for selected hackathon
  const currentReg = registrations.find((r) => r.hackathonId === selectedHackathonId);
  const userHasTeam = currentReg && currentReg.teamName;

  // Selected Hackathon title helper
  const selectedHackTitle = hackathons.find((h) => h.id === selectedHackathonId)?.title || "Selected Hackathon";

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800">Team Hub</h1>
        <p className="text-slate-500 text-sm">
          Collaborate with builders. Register team details or join existing developer groups.
        </p>
      </div>

      {joinedHackathons.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: Hackathon Selector */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</span>
              Select Hackathon
            </h2>
            <Card className="border border-slate-200">
              <CardContent className="p-6 space-y-3">
                <span className="text-xs font-semibold text-slate-500">SELECT FROM JOINED HACKATHONS</span>
                <div className="space-y-2">
                  {joinedHackathons.map((hack) => {
                    const isSelected = selectedHackathonId === hack.id;
                    const reg = registrations.find((r) => r.hackathonId === hack.id);
                    const teamName = reg ? reg.teamName : null;

                    return (
                      <button
                        key={hack.id}
                        onClick={() => setSelectedHackathonId(hack.id)}
                        className={`w-full text-left p-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? "border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm"
                            : "border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold line-clamp-1">{hack.title}</h4>
                            <span className="text-[10px] text-slate-400 font-medium block mt-1">
                              {teamName ? `👥 ${teamName}` : "⚠️ No team registered yet"}
                            </span>
                          </div>
                          {isSelected && <span className="text-blue-600 text-xs">✓ Active</span>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right panel: Active Action/Details */}
          <div className="lg:col-span-2 space-y-4">
            {selectedHackathonId ? (
              userHasTeam ? (
                /* Team Display Dashboard Card */
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">✓</span>
                    Your Team Status
                  </h2>
                  <Card className="border border-green-100 bg-gradient-to-br from-green-50/10 to-slate-50 shadow-sm overflow-hidden">
                    <CardHeader className="p-6 border-b border-slate-100 bg-slate-50/30">
                      <span className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">
                        REGISTRATION CONFIRMED
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-800">
                        {currentReg.teamName}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        For event: <span className="font-semibold text-slate-700">{selectedHackTitle}</span>
                      </p>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {/* Team Code block */}
                      <div className="p-4 bg-slate-900 text-white rounded-xl flex justify-between items-center shadow-md">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                            Team Access Code
                          </span>
                          <h4 className="text-xl font-mono font-bold tracking-widest text-emerald-400">
                            TX-{selectedHackathonId.toUpperCase()}-{userId.substring(0, 4).toUpperCase()}
                          </h4>
                        </div>
                        <button
                          onClick={() => alert("Team Access Code copied to clipboard!")}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700 cursor-pointer"
                        >
                          Copy Code
                        </button>
                      </div>

                      {/* Team Members List */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Active Team Members (2)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {/* User card */}
                          <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                              {user?.firstName ? user.firstName[0].toUpperCase() : "U"}
                            </div>
                            <div>
                              <h5 className="font-bold text-slate-800 text-xs">
                                {user?.firstName} {user?.lastName} (You)
                              </h5>
                              <span className="text-[10px] text-slate-400">Team Leader</span>
                            </div>
                          </div>

                          {/* Teammates simulated */}
                          <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">
                              J
                            </div>
                            <div>
                              <h5 className="font-bold text-slate-800 text-xs">John Doe</h5>
                              <span className="text-[10px] text-slate-400">Software Developer</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                /* Form to Create/Join Team */
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">2</span>
                    Register Team
                  </h2>

                  {/* Mode switcher */}
                  <div className="flex gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit">
                    <button
                      onClick={() => setActiveMode("create")}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeMode === "create" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-800"
                      }`}
                    >
                      Create Team
                    </button>
                    <button
                      onClick={() => setActiveMode("join")}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeMode === "join" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-800"
                      }`}
                    >
                      Join Existing Team
                    </button>
                  </div>

                  <Card className="border border-slate-200">
                    <CardContent className="p-6">
                      {activeMode === "create" ? (
                        /* CREATE TEAM FORM */
                        <form onSubmit={handleCreateTeam} className="space-y-4">
                          <div className="space-y-2">
                            <label htmlFor="teamName" className="block text-xs font-semibold text-slate-700">
                              Team Name
                            </label>
                            <Input
                              id="teamName"
                              required
                              value={teamName}
                              onChange={(e) => setTeamName(e.target.value)}
                              placeholder="e.g. Prompt Wizards"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="block text-xs font-semibold text-slate-700">
                              Invite Team Members (Optional)
                            </label>
                            <div className="flex gap-2">
                              <Input
                                value={memberInput}
                                onChange={(e) => setMemberInput(e.target.value)}
                                placeholder="Teammate name or email"
                              />
                              <Button type="button" onClick={handleAddMember} variant="secondary">
                                Add
                              </Button>
                            </div>

                            {/* Added list */}
                            {members.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-2">
                                {members.map((m, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200"
                                  >
                                    {m}
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveMember(idx)}
                                      className="text-red-500 hover:text-red-700 font-bold focus:outline-none"
                                    >
                                      ×
                                    </button>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="pt-4 border-t border-slate-100 flex justify-end">
                            <Button type="submit" isLoading={registerTeamMutation.isPending}>
                              Create & Register Team
                            </Button>
                          </div>
                        </form>
                      ) : (
                        /* JOIN TEAM FORM */
                        <form onSubmit={handleJoinTeam} className="space-y-4">
                          <div className="space-y-2">
                            <label htmlFor="teamCode" className="block text-xs font-semibold text-slate-700">
                              Team Access Code
                            </label>
                            <Input
                              id="teamCode"
                              required
                              value={teamCodeInput}
                              onChange={(e) => setTeamCodeInput(e.target.value)}
                              placeholder="e.g. TX-H1-USERID"
                            />
                            <p className="text-[10px] text-slate-400">
                              Enter the team code shared with you by the Team Leader.
                            </p>
                          </div>

                          <div className="pt-4 border-t border-slate-100 flex justify-end">
                            <Button type="submit" isLoading={registerTeamMutation.isPending}>
                              Request Join Team
                            </Button>
                          </div>
                        </form>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )
            ) : (
              <Card className="border border-dashed border-slate-300">
                <CardContent className="p-12 text-center space-y-2">
                  <span className="text-slate-300 text-4xl block">👥</span>
                  <h4 className="font-bold text-slate-800 text-sm">No Hackathon Selected</h4>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Select a hackathon challenge from the left panel to register your developer team.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      ) : (
        <Card className="border border-dashed border-slate-300">
          <CardContent className="p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0" />
              </svg>
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-800 text-lg">No Joined Hackathons</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                You must join a hackathon challenge before registering or managing your developer team.
              </p>
            </div>
            <Link
              href="/participant/hackathons"
              className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              Browse Hackathons
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
