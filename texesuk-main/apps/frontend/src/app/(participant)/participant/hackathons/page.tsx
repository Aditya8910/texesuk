"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { participantApi, type Hackathon } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { Modal } from "@/components/ui/modal";
import Link from "next/link";

export default function HackathonsPage() {
  const { user } = useAuth();
  const userId = user?.id || "";
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<"all" | "my">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHackathon, setSelectedHackathon] = useState<Hackathon | null>(null);
  const [motivation, setMotivation] = useState("");
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  // Queries
  const { data: hackathons = [], isLoading: isHackathonsLoading } = useQuery({
    queryKey: ["hackathons"],
    queryFn: () => participantApi.getHackathons(),
  });

  const { data: registrations = [], isLoading: isRegLoading } = useQuery({
    queryKey: ["participant", "registrations", userId],
    queryFn: () => participantApi.getRegistrations(userId),
    enabled: !!userId,
  });

  // Mutation
  const joinMutation = useMutation({
    mutationFn: ({ hackathonId, motivation }: { hackathonId: string; motivation: string }) =>
      participantApi.joinHackathon(userId, hackathonId, motivation),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participant", "registrations", userId] });
      setIsJoinModalOpen(false);
      setMotivation("");
      setSelectedHackathon(null);
    },
  });

  const isLoading = isHackathonsLoading || isRegLoading;

  // Helpers
  const isRegistered = (hackathonId: string) => {
    return registrations.some((reg) => reg.hackathonId === hackathonId);
  };

  const getRegistrationStatus = (hackathonId: string) => {
    const reg = registrations.find((r) => r.hackathonId === hackathonId);
    return reg ? reg.status : null;
  };

  // Filters
  const filteredHackathons = hackathons.filter((hack) => {
    const matchesSearch = hack.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hack.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === "my") {
      return matchesSearch && isRegistered(hack.id);
    }
    return matchesSearch;
  });

  const handleOpenJoinModal = (hack: Hackathon) => {
    setSelectedHackathon(hack);
    setIsJoinModalOpen(true);
  };

  const handleJoinConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHackathon) return;
    joinMutation.mutate({
      hackathonId: selectedHackathon.id,
      motivation,
    });
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">Hackathon Challenge Hub</h1>
          <p className="text-slate-500 text-sm">
            Find competitions, build innovations, and unlock verified credential accreditations.
          </p>
        </div>
      </div>

      {/* Tabs, Search Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
              activeTab === "all"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Challenges
          </button>
          <button
            onClick={() => setActiveTab("my")}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
              activeTab === "my"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            My Registrations ({registrations.length})
          </button>
        </div>
        <div className="w-full md:w-64 relative">
          <input
            type="text"
            placeholder="Search hackathons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : filteredHackathons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHackathons.map((hack) => {
            const registered = isRegistered(hack.id);
            const status = getRegistrationStatus(hack.id);

            return (
              <Card key={hack.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 border border-slate-200">
                <CardHeader className="p-6 pb-0">
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <Badge variant={hack.status === "ACTIVE" ? "success" : "warning"}>
                      {hack.status}
                    </Badge>
                    {registered && (
                      <span className="text-xs bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-full">
                        ✓ Registered
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-slate-800 line-clamp-2 text-base leading-snug">
                    {hack.title}
                  </h3>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">
                    {hack.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium block">PRIZE POOL</span>
                      <span className="font-bold text-slate-700">
                        {hack.prizePool.toLocaleString()} {hack.currency}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">MAX CAPACITY</span>
                      <span className="font-bold text-slate-700">
                        {hack.maxParticipants} builders
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-400 font-medium block">TIMELINE</span>
                      <span className="font-semibold text-slate-600">
                        {new Date(hack.startDate).toLocaleDateString()} – {new Date(hack.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    {registered ? (
                      <div className="flex gap-2">
                        <Link
                          href="/participant/assessments"
                          className="flex-1 text-center py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors"
                        >
                          View Assessments
                        </Link>
                        <Link
                          href="/participant/team"
                          className="px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition-colors"
                        >
                          Team Hub
                        </Link>
                      </div>
                    ) : (
                      <Button
                        onClick={() => handleOpenJoinModal(hack)}
                        className="w-full text-xs py-2.5 font-bold cursor-pointer"
                        disabled={hack.status !== "ACTIVE"}
                      >
                        Register to Challenge
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border border-dashed border-slate-300">
          <CardContent className="p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-800 text-lg">No Hackathons Found</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                No hackathons match your search queries. Try modifying your filter tabs or search query.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Join/Registration Modal */}
      {isJoinModalOpen && selectedHackathon && (
        <Modal
          isOpen={isJoinModalOpen}
          onClose={() => setIsJoinModalOpen(false)}
          title={`Register: ${selectedHackathon.title}`}
        >
          <form onSubmit={handleJoinConfirm} className="space-y-4 pt-2">
            <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-100 space-y-2 text-xs text-slate-700">
              <h4 className="font-bold text-blue-900">Event Agreement & Rules</h4>
              <p className="leading-relaxed">
                By registering, you agree to:
                <br />• Submit original code created during the hackathon.
                <br />• Comply with the rules: <span className="italic">{selectedHackathon.rules}</span>.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="motivation" className="block text-xs font-semibold text-slate-700">
                Why do you want to join this challenge? (Motivation)
              </label>
              <textarea
                id="motivation"
                required
                rows={4}
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                placeholder="Briefly state your motivation, tech stack, and goals..."
                className="w-full px-3 py-2 border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
              />
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsJoinModalOpen(false)}
                className="px-4 py-2 border rounded-lg border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <Button
                type="submit"
                isLoading={joinMutation.isPending}
                className="px-4 py-2 text-sm font-semibold cursor-pointer"
              >
                Confirm Registration
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
