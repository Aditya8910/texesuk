"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { participantApi, type Assessment, type Submission } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";

export default function AssessmentsPage() {
  const { user } = useAuth();
  const userId = user?.id || "";
  const userFullName = user ? `${user.firstName} ${user.lastName}` : "Participant";
  const queryClient = useQueryClient();

  // State to track active assessment play
  const [activeAssessment, setActiveAssessment] = useState<Assessment | null>(null);
  const [activeSubmission, setActiveSubmission] = useState<Submission | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);

  // Queries
  const { data: registrations = [], isLoading: isRegLoading } = useQuery({
    queryKey: ["participant", "registrations", userId],
    queryFn: () => participantApi.getRegistrations(userId),
    enabled: !!userId,
  });

  const { data: assessments = [], isLoading: isAssessmentsLoading } = useQuery({
    queryKey: ["assessments"],
    queryFn: () => participantApi.getAssessments(),
  });

  const { data: submissions = [], isLoading: isSubLoading } = useQuery({
    queryKey: ["participant", "submissions", userId],
    queryFn: () => participantApi.getSubmissions(userId),
    enabled: !!userId,
  });

  // Mutations
  const startMutation = useMutation({
    mutationFn: (assessmentId: string) => participantApi.startAssessment(userId, assessmentId),
    onSuccess: (sub, assessmentId) => {
      queryClient.invalidateQueries({ queryKey: ["participant", "submissions", userId] });
      const assessment = assessments.find((a) => a.id === assessmentId);
      if (assessment) {
        setActiveAssessment(assessment);
        setActiveSubmission(sub);
        setAnswers(sub.answers || {});
        setTimeLeft(assessment.duration * 60);
        setCurrentQuestionIdx(0);
      }
    },
  });

  const submitMutation = useMutation({
    mutationFn: ({ subId, answers }: { subId: string; answers: Record<string, string> }) =>
      participantApi.submitAssessment(userId, subId, answers, userFullName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participant", "submissions", userId] });
      queryClient.invalidateQueries({ queryKey: ["participant", "certificates", userId] });
      setActiveAssessment(null);
      setActiveSubmission(null);
    },
  });

  // Timer Effect
  useEffect(() => {
    if (!activeAssessment || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Auto submit when time runs out
          clearInterval(timer);
          if (activeSubmission) {
            submitMutation.mutate({ subId: activeSubmission.id, answers });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeAssessment, timeLeft, activeSubmission, answers, submitMutation]);

  const isLoading = isRegLoading || isAssessmentsLoading || isSubLoading;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  // Filter assessments based on hackathons joined
  const joinedHackathonIds = registrations.map((r) => r.hackathonId);
  const eligibleAssessments = assessments.filter((a) => joinedHackathonIds.includes(a.hackathonId));

  const getSubmissionStatus = (assessmentId: string) => {
    const sub = submissions.find((s) => s.assessmentId === assessmentId);
    return sub ? sub : null;
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  // ----------------------------------------------------
  // RENDER FUNCTION: Quiz Player Interface
  // ----------------------------------------------------
  if (activeAssessment && activeSubmission) {
    const currentQuestion = activeAssessment.questions[currentQuestionIdx];
    const progressPercent = Math.round(((currentQuestionIdx + 1) / activeAssessment.questions.length) * 100);

    const handleSelectOption = (option: string) => {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: option,
      }));
    };

    const handleNext = () => {
      if (currentQuestionIdx < activeAssessment.questions.length - 1) {
        setCurrentQuestionIdx((prev) => prev + 1);
      }
    };

    const handlePrev = () => {
      if (currentQuestionIdx > 0) {
        setCurrentQuestionIdx((prev) => prev - 1);
      }
    };

    const handleSubmitQuiz = () => {
      if (window.confirm("Are you sure you want to submit your assessment?")) {
        submitMutation.mutate({ subId: activeSubmission.id, answers });
      }
    };

    return (
      <div className="p-8 max-w-3xl mx-auto space-y-6">
        {/* Timer, Title bar */}
        <div className="flex justify-between items-center bg-slate-900 text-white p-5 rounded-2xl shadow-lg border border-slate-800">
          <div>
            <span className="text-[10px] uppercase font-bold text-blue-400">Coding Assessment</span>
            <h2 className="text-lg font-bold leading-tight truncate max-w-[400px]">
              {activeAssessment.title}
            </h2>
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
            <svg className="w-4 h-4 text-red-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-mono text-sm font-bold text-red-400">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-500 font-semibold">
            <span>Progress: Question {currentQuestionIdx + 1} of {activeAssessment.questions.length}</span>
            <span>{progressPercent}% Complete</span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Panel */}
        <Card className="shadow-md border border-slate-200">
          <CardHeader className="p-8 bg-slate-50/50 border-b border-slate-100">
            <span className="text-xs text-slate-500 font-bold block mb-2">QUESTION {currentQuestionIdx + 1}</span>
            <h3 className="text-lg font-bold text-slate-800 leading-snug">
              {currentQuestion.questionText}
            </h3>
          </CardHeader>
          <CardContent className="p-8 space-y-4">
            {currentQuestion.questionType === "MULTIPLE_CHOICE" && currentQuestion.options ? (
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt) => {
                  const isSelected = answers[currentQuestion.id] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full text-left p-4 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? "border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300"
                        }`}>
                          {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        <span>{opt}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <textarea
                value={answers[currentQuestion.id] || ""}
                onChange={(e) => handleSelectOption(e.target.value)}
                placeholder="Type your answer here..."
                rows={5}
                className="w-full p-4 border rounded-xl border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
              />
            )}
          </CardContent>
          <CardFooter className="p-6 bg-slate-50/30 border-t border-slate-100 flex justify-between">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIdx === 0}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Previous Question
            </button>

            {currentQuestionIdx === activeAssessment.questions.length - 1 ? (
              <Button
                onClick={handleSubmitQuiz}
                isLoading={submitMutation.isPending}
                className="px-5 py-2 font-bold text-xs cursor-pointer"
              >
                Submit Assessment
              </Button>
            ) : (
              <button
                onClick={handleNext}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
              >
                Next Question
              </button>
            )}
          </CardFooter>
        </Card>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER FUNCTION: Default Assessments Dashboard List
  // ----------------------------------------------------
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800">Coding Assessments</h1>
        <p className="text-slate-500 text-sm">
          Challenge yourself, verify your skills, and unlock certificate accreditations.
        </p>
      </div>

      {eligibleAssessments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eligibleAssessments.map((assessment) => {
            const submission = getSubmissionStatus(assessment.id);
            const isGraded = submission?.status === "GRADED";
            const score = submission?.score;
            const passed = score !== undefined && score !== null && score >= assessment.passingScore;

            return (
              <Card key={assessment.id} className="hover:shadow-md transition-shadow border border-slate-200 flex flex-col justify-between">
                <CardHeader className="p-6 pb-2">
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                      {assessment.type} • ⏳ {assessment.duration} mins
                    </span>

                    {submission ? (
                      isGraded ? (
                        <Badge variant={passed ? "success" : "danger"}>
                          {passed ? `Passed (${score}%)` : `Failed (${score}%)`}
                        </Badge>
                      ) : (
                        <Badge variant="warning">Submitted</Badge>
                      )
                    ) : (
                      <Badge variant="default">Not Started</Badge>
                    )}
                  </div>
                  <h3 className="font-extrabold text-slate-800 text-base leading-snug">
                    {assessment.title}
                  </h3>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-4">
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {assessment.description}
                  </p>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Total Marks:</span>
                      <span className="font-bold text-slate-700">{assessment.totalPoints} pts</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Passing Criteria:</span>
                      <span className="font-bold text-slate-700">{assessment.passingScore}%</span>
                    </div>
                  </div>

                  {/* Submission detail report */}
                  {isGraded && submission && (
                    <div className={`p-4 rounded-xl border text-xs space-y-2 ${passed ? "bg-green-50/50 border-green-100" : "bg-red-50/50 border-red-100"}`}>
                      <h4 className={`font-bold ${passed ? "text-green-800" : "text-red-800"}`}>
                        Evaluation Feedback
                      </h4>
                      <p className="text-slate-600 leading-relaxed italic">
                        &quot;{submission.feedback}&quot;
                      </p>
                      {passed && (
                        <div className="flex gap-2 pt-2 border-t border-green-200/50">
                          <Link
                            href="/participant/certificates"
                            className="text-green-700 font-bold hover:underline flex items-center gap-1"
                          >
                            🎓 Download Certificate
                          </Link>
                          <span className="text-slate-300">|</span>
                          <Link
                            href="/participant/leaderboards"
                            className="text-green-700 font-bold hover:underline"
                          >
                            📊 View Leaderboard
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="p-6 pt-0 border-t border-slate-100/50 bg-slate-50/20">
                  {submission ? (
                    <Button disabled className="w-full text-xs py-2.5 font-bold">
                      {isGraded ? "Evaluation Completed" : "Under Grading Review"}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => startMutation.mutate(assessment.id)}
                      isLoading={startMutation.isPending}
                      className="w-full text-xs py-2.5 font-bold cursor-pointer"
                    >
                      Start Assessment
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border border-dashed border-slate-300">
          <CardContent className="p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-800 text-lg">No Eligible Assessments</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Assessments will appear here once you join hackathon events that have active challenges.
              </p>
            </div>
            <Link
              href="/participant/hackathons"
              className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              Browse Hackathons to Join
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
