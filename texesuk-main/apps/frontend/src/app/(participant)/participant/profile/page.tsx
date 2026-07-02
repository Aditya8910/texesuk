"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { participantApi } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export default function ProfilePage() {
  const { user } = useAuth();
  const userId = user?.id || "";
  const queryClient = useQueryClient();

  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [bio, setBio] = useState("");
  const [university, setUniversity] = useState("");
  const [graduationYear, setGraduationYear] = useState(2027);
  const [gpa, setGpa] = useState(3.5);

  // Resume upload states
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isSuccessMsg, setIsSuccessMsg] = useState(false);

  // Queries
  const { data: profile, isLoading } = useQuery({
    queryKey: ["participant", "profile", userId],
    queryFn: () => participantApi.getProfile(userId),
    enabled: !!userId,
  });

  // Sync profile details to form states when loaded
  useEffect(() => {
    if (profile) {
      setBio(profile.bio || "");
      setUniversity(profile.university || "");
      setGraduationYear(profile.graduationYear || 2027);
      setGpa(profile.gpa || 3.5);
    }
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
    }
  }, [profile, user]);

  // Mutations
  const updateProfileMutation = useMutation({
    mutationFn: (data: { bio: string; university: string; graduationYear: number; gpa: number }) =>
      participantApi.updateProfile(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participant", "profile", userId] });
      setIsSuccessMsg(true);
      setTimeout(() => setIsSuccessMsg(false), 3000);
    },
  });

  const uploadResumeMutation = useMutation({
    mutationFn: (fileName: string) => participantApi.uploadResume(userId, fileName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participant", "profile", userId] });
      setUploadProgress(null);
    },
  });

  const deleteResumeMutation = useMutation({
    mutationFn: () => participantApi.deleteResume(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participant", "profile", userId] });
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate({
      bio,
      university,
      graduationYear,
      gpa,
    });
  };

  // Simulate file upload progress
  const simulateUpload = (fileName: string) => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) {
          clearInterval(interval);
          return null;
        }
        if (prev >= 100) {
          clearInterval(interval);
          uploadResumeMutation.mutate(fileName);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateUpload(file.name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      simulateUpload(file.name);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800">Profile & Resume</h1>
        <p className="text-slate-500 text-sm">
          Keep your professional details updated and manage resume credential packages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form: Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-slate-200">
            <CardHeader className="p-6 border-b border-slate-100 bg-slate-50/20">
              <h3 className="font-extrabold text-slate-800 text-base">Edit Profile Details</h3>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-slate-700">First Name</label>
                    <Input disabled value={firstName} />
                    <span className="text-[9px] text-slate-400">Locked value (update through auth)</span>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-slate-700">Last Name</label>
                    <Input disabled value={lastName} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="bio" className="block text-xs font-semibold text-slate-700">Biography</label>
                  <textarea
                    id="bio"
                    required
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    className="w-full px-3 py-2 border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1 space-y-2">
                    <label htmlFor="university" className="block text-xs font-semibold text-slate-700">University</label>
                    <Input
                      id="university"
                      required
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      placeholder="e.g. Stanford University"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="gradYear" className="block text-xs font-semibold text-slate-700">Graduation Year</label>
                    <Input
                      id="gradYear"
                      type="number"
                      required
                      value={graduationYear}
                      onChange={(e) => setGraduationYear(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="gpa" className="block text-xs font-semibold text-slate-700">Academic GPA</label>
                    <Input
                      id="gpa"
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      required
                      value={gpa}
                      onChange={(e) => setGpa(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  {isSuccessMsg && (
                    <span className="text-xs text-green-600 font-bold">✓ Profile updated successfully!</span>
                  )}
                  <div className="flex justify-end gap-2 ml-auto">
                    <Button type="submit" isLoading={updateProfileMutation.isPending}>
                      Save Changes
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Form: Resume Upload */}
        <div className="space-y-6">
          <Card className="border border-slate-200">
            <CardHeader className="p-6 border-b border-slate-100 bg-slate-50/20">
              <h3 className="font-extrabold text-slate-800 text-base">Resume / CV Manager</h3>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {profile?.resumeName ? (
                /* Resume uploaded display */
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span className="text-2xl">📄</span>
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-slate-800 text-xs truncate max-w-[150px]">
                        {profile.resumeName}
                      </h4>
                      <span className="text-[10px] text-slate-400 block">Verified PDF</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete your resume?")) {
                        deleteResumeMutation.mutate();
                      }
                    }}
                    className="text-xs font-bold text-red-500 hover:text-red-700 hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              ) : (
                /* Resume drag upload form */
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                    dragActive ? "border-blue-500 bg-blue-50/30" : "border-slate-300 bg-slate-50"
                  } ${uploadProgress !== null ? "pointer-events-none opacity-80" : ""}`}
                >
                  {uploadProgress !== null ? (
                    <div className="space-y-4 py-4">
                      <Spinner className="mx-auto" />
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-600">Uploading File...</span>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-blue-600 h-full transition-all duration-150"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <span className="text-4xl block">📥</span>
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">Drag & Drop Resume</span>
                        <span className="text-[10px] text-slate-400 block">Supports PDF, DOCX (Max 5MB)</span>
                      </div>
                      <div>
                        <label className="inline-flex py-1.5 px-3 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-700 hover:bg-slate-50 shadow-sm cursor-pointer transition-colors">
                          Choose File
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={handleFileChange}
                          />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
