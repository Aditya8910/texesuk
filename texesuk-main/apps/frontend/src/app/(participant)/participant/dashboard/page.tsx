"use client";

import { useQuery } from "@tanstack/react-query";
import { participantApi } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";

export default function ParticipantDashboardPage() {
  const { user } = useAuth();
  const userId = user?.id || "";

  // Queries
  const { data: profile, isLoading: isProfileLoading } = useQuery({
    queryKey: ["participant", "profile", userId],
    queryFn: () => participantApi.getProfile(userId),
    enabled: !!userId,
  });

  const { data: registrations, isLoading: isRegLoading } = useQuery({
    queryKey: ["participant", "registrations", userId],
    queryFn: () => participantApi.getRegistrations(userId),
    enabled: !!userId,
  });

  const { data: submissions, isLoading: isSubLoading } = useQuery({
    queryKey: ["participant", "submissions", userId],
    queryFn: () => participantApi.getSubmissions(userId),
    enabled: !!userId,
  });

  const { data: certificates, isLoading: isCertLoading } = useQuery({
    queryKey: ["participant", "certificates", userId],
    queryFn: () => participantApi.getCertificates(userId),
    enabled: !!userId,
  });

  const isLoading = isProfileLoading || isRegLoading || isSubLoading || isCertLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  // Derived Analytics Stats
  const joinedHackathonsCount = registrations?.length || 0;
  const completedAssessments = submissions?.filter((s) => s.status === "GRADED") || [];
  const completedAssessmentsCount = completedAssessments.length;

  const averageScore = completedAssessmentsCount > 0
    ? Math.round(completedAssessments.reduce((acc, curr) => acc + (curr.score || 0), 0) / completedAssessmentsCount)
    : 0;

  // Mock global rank based on submissions
  const globalRank = completedAssessmentsCount > 0
    ? Math.max(1, 15 - completedAssessmentsCount * 3 + (averageScore > 85 ? -1 : 1))
    : "-";

  // Build a nice activity log feed based on actual state
  const activities = [];
  if (profile?.resumeName) {
    activities.push({
      id: "act-resume",
      text: `Uploaded resume: "${profile.resumeName}"`,
      time: "Recent",
      icon: (
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      ),
    });
  }

  registrations?.forEach((reg) => {
    activities.push({
      id: `act-reg-${reg.id}`,
      text: `Joined Hackathon event: "${reg.hackathonId === "h-1" ? "Global Generative AI Hackathon 2026" : reg.hackathonId === "h-2" ? "Full-Stack Web3 Developer Challenge" : "Data Science & Predictive Analytics Olympiad"}"`,
      time: new Date(reg.createdAt).toLocaleDateString(),
      icon: (
        <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
      ),
    });

    if (reg.teamName) {
      activities.push({
        id: `act-team-${reg.id}`,
        text: `Registered team "${reg.teamName}"`,
        time: "Recent",
        icon: (
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        ),
      });
    }
  });

  submissions?.forEach((sub) => {
    activities.push({
      id: `act-sub-${sub.id}`,
      text: `Submitted assessment for ${sub.assessmentId === "a-1" ? "AI/ML Basics" : "Smart Contract Security"}. Score: ${sub.score}%`,
      time: sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString() : "Recent",
      icon: (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${sub.score && sub.score >= 70 ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
      ),
    });
  });

  certificates?.forEach((cert) => {
    activities.push({
      id: `act-cert-${cert.id}`,
      text: `Earned Certificate: "${cert.title}"`,
      time: new Date(cert.issuedAt).toLocaleDateString(),
      icon: (
        <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14" />
          </svg>
        </div>
      ),
    });
  });

  // Sort activities (newest first, simple fallback sorting)
  activities.reverse();

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-2xl text-white shadow-xl">
        <div>
          <h1 className="text-3xl font-extrabold mb-2">Welcome Back, {user?.firstName}!</h1>
          <p className="text-blue-100 max-w-md text-sm">
            Track your performance, join coding challenges, build teams, and download certificates.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/participant/hackathons"
            className="px-5 py-2.5 rounded-lg bg-white text-blue-700 hover:bg-slate-50 font-bold text-sm shadow-sm transition-all"
          >
            Browse Hackathons
          </Link>
          <Link
            href="/participant/profile"
            className="px-5 py-2.5 rounded-lg bg-blue-500/30 text-white hover:bg-blue-500/40 border border-blue-400/30 font-bold text-sm transition-all"
          >
            Update Profile
          </Link>
        </div>
      </div>

      {/* Analytics stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                Hackathons Joined
              </span>
              <h3 className="text-3xl font-extrabold text-slate-800">{joinedHackathonsCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2" />
              </svg>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                Assessments Done
              </span>
              <h3 className="text-3xl font-extrabold text-slate-800">{completedAssessmentsCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              </svg>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                Average Test Score
              </span>
              <h3 className="text-3xl font-extrabold text-slate-800">
                {averageScore > 0 ? `${averageScore}%` : "-"}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                Global Standing Rank
              </span>
              <h3 className="text-3xl font-extrabold text-slate-800">{globalRank}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main dashboard content grids */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Quick Actions and Active Hackathons */}
        <div className="lg:col-span-2 space-y-8">
          {/* Active Hackathons */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              My Registered Hackathons
            </h2>

            {registrations && registrations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {registrations.map((reg) => {
                  const isGenAi = reg.hackathonId === "h-1";
                  const title = isGenAi ? "Global Generative AI Hackathon 2026" : "Full-Stack Web3 Developer Challenge";
                  const date = isGenAi ? "July 15 - 20, 2026" : "August 1 - 7, 2026";
                  const gradient = isGenAi ? "from-blue-500/10 to-indigo-500/5" : "from-purple-500/10 to-indigo-500/5";
                  const border = isGenAi ? "border-blue-100" : "border-purple-100";

                  return (
                    <Card key={reg.id} className={`border ${border} bg-gradient-to-br ${gradient} shadow-sm overflow-hidden`}>
                      <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-xs bg-green-100 text-green-800 font-bold px-2.5 py-0.5 rounded-full">
                              Registered
                            </span>
                            {reg.teamName && (
                              <span className="text-xs bg-slate-800 text-slate-200 font-medium px-2 py-0.5 rounded-md truncate max-w-[120px]">
                                👥 {reg.teamName}
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-slate-800 line-clamp-2 text-sm">{title}</h4>
                          <span className="text-xs text-slate-500 block mt-2">📅 {date}</span>
                        </div>
                        <div className="flex gap-2">
                          <Link
                            href="/participant/assessments"
                            className="flex-1 text-center py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors"
                          >
                            Go to Assessments
                          </Link>
                          {!reg.teamName && (
                            <Link
                              href="/participant/team"
                              className="px-3 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors"
                            >
                              Create Team
                            </Link>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="border border-dashed border-slate-300">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800 text-sm">No Joined Hackathons</h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      You haven&apos;t joined any hackathons yet. Find a challenge and test your skills!
                    </p>
                  </div>
                  <Link
                    href="/participant/hackathons"
                    className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors"
                  >
                    Join a Hackathon
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Quick Journey Guide */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Your Journey Roadmap
            </h2>
            <Card>
              <CardContent className="p-6">
                <div className="relative border-l-2 border-slate-200 ml-4 space-y-6">
                  {/* Step 1 */}
                  <div className="relative pl-6">
                    <span className={`absolute left-0 -translate-x-[50%] -translate-y-[10%] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${joinedHackathonsCount > 0 ? "bg-green-500 text-white" : "bg-slate-200 text-slate-600"}`}>
                      1
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm">Join a Hackathon</h4>
                    <p className="text-xs text-slate-500">
                      Explore active competitions and click register to participate.
                    </p>
                  </div>
                  {/* Step 2 */}
                  <div className="relative pl-6">
                    <span className={`absolute left-0 -translate-x-[50%] -translate-y-[10%] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${completedAssessmentsCount > 0 ? "bg-green-500 text-white" : "bg-slate-200 text-slate-600"}`}>
                      2
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm">Get Evaluated</h4>
                    <p className="text-xs text-slate-500">
                      Complete smart coding assessments to verify your skills.
                    </p>
                  </div>
                  {/* Step 3 */}
                  <div className="relative pl-6">
                    <span className={`absolute left-0 -translate-x-[50%] -translate-y-[10%] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${certificates && certificates.length > 0 ? "bg-green-500 text-white" : "bg-slate-200 text-slate-600"}`}>
                      3
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm">Earn Accreditations</h4>
                    <p className="text-xs text-slate-500">
                      Download certificate credentials to boost your profile and stand out to sponsors.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right column: Activity feed */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Recent Activity Log
          </h2>

          <Card>
            <CardContent className="p-6">
              {activities.length > 0 ? (
                <div className="space-y-5">
                  {activities.map((act) => (
                    <div key={act.id} className="flex gap-3 items-start">
                      <div className="shrink-0 mt-0.5">{act.icon}</div>
                      <div className="flex-1 space-y-0.5">
                        <p className="text-xs text-slate-700 font-medium leading-relaxed">
                          {act.text}
                        </p>
                        <span className="text-[10px] text-slate-400 block">{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 space-y-2">
                  <span className="text-slate-300 text-4xl block">📋</span>
                  <p className="text-xs text-slate-400 font-medium">No actions logged yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
