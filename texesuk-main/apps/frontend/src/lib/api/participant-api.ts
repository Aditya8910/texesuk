export interface ParticipantProfile {
  userId: string;
  bio: string;
  university: string;
  graduationYear: number;
  gpa: number;
  resumeName: string | null;
  resumeUrl: string | null;
}

export interface Hackathon {
  id: string;
  title: string;
  slug: string;
  description: string;
  rules: string;
  prizePool: number;
  currency: string;
  status: "DRAFT" | "PUBLISHED" | "ACTIVE" | "COMPLETED" | "CANCELLED";
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  maxParticipants: number;
}

export interface HackathonRegistration {
  id: string;
  hackathonId: string;
  participantId: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "WAITLISTED";
  teamName: string | null;
  motivation: string;
  createdAt: string;
}

export interface AssessmentQuestion {
  id: string;
  questionText: string;
  questionType: "MULTIPLE_CHOICE" | "SHORT_ANSWER";
  options?: string[];
  correctAnswer: string;
  points: number;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  type: "QUIZ" | "ASSIGNMENT" | "PROJECT" | "INTERVIEW";
  hackathonId: string;
  duration: number; // in minutes
  totalPoints: number;
  passingScore: number;
  questions: AssessmentQuestion[];
}

export interface Submission {
  id: string;
  assessmentId: string;
  participantId: string;
  status: "DRAFT" | "SUBMITTED" | "GRADED";
  score: number | null;
  feedback: string | null;
  answers: Record<string, string>;
  submittedAt: string | null;
}

export interface Certificate {
  id: string;
  userId: string;
  title: string;
  description: string;
  issuedAt: string;
  fileUrl: string | null;
  issuerName: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  teamName: string | null;
  score: number;
  status: string;
  isCurrentUser?: boolean;
}

// Initial Data
const DEFAULT_HACKATHONS: Hackathon[] = [
  {
    id: "h-1",
    title: "Global Generative AI Hackathon 2026",
    slug: "global-gen-ai-2026",
    description: "Build the next generation of AI agents, assistant models, and multimodal tools to address real-world challenges. Partnered with major cloud providers to offer GPU cloud credits to all approved teams.",
    rules: "Teams of 1 to 4 members. All code must be submitted via Github. Third-party APIs allowed. No pre-built projects.",
    prizePool: 50000,
    currency: "USD",
    status: "ACTIVE",
    startDate: "2026-07-15T00:00:00Z",
    endDate: "2026-07-20T00:00:00Z",
    registrationDeadline: "2026-07-12T00:00:00Z",
    maxParticipants: 500,
  },
  {
    id: "h-2",
    title: "Full-Stack Web3 Developer Challenge",
    slug: "web3-dev-challenge",
    description: "Design decentralized applications that solve actual usability issues in Web3. Focus on account abstraction, gasless transactions, and seamless UX.",
    rules: "Must deploy smart contracts to testnet. Frontend must be fully functional. Open source requirement.",
    prizePool: 30000,
    currency: "USD",
    status: "ACTIVE",
    startDate: "2026-08-01T00:00:00Z",
    endDate: "2026-08-07T00:00:00Z",
    registrationDeadline: "2026-07-28T00:00:00Z",
    maxParticipants: 300,
  },
  {
    id: "h-3",
    title: "Data Science & Predictive Analytics Olympiad",
    slug: "data-science-olympiad",
    description: "Analyze large-scale tabular datasets to predict urban mobility bottlenecks and energy supply optimization in smart cities.",
    rules: "Individual or team of 2. Use our hosted Jupyter environments. Evaluation based on test set accuracy/RMSE.",
    prizePool: 25000,
    currency: "USD",
    status: "PUBLISHED",
    startDate: "2026-09-10T00:00:00Z",
    endDate: "2026-09-14T00:00:00Z",
    registrationDeadline: "2026-09-08T00:00:00Z",
    maxParticipants: 1000,
  },
];

const DEFAULT_ASSESSMENTS: Assessment[] = [
  {
    id: "a-1",
    title: "AI/ML Basics & Prompt Engineering Quiz",
    description: "Test your knowledge on transformer architecture, parameter tuning, context windows, and prompt optimization techniques.",
    type: "QUIZ",
    hackathonId: "h-1",
    duration: 15,
    totalPoints: 100,
    passingScore: 70,
    questions: [
      {
        id: "q1",
        questionText: "Which architecture introduced self-attention mechanism?",
        questionType: "MULTIPLE_CHOICE",
        options: ["RNN", "Transformer", "LSTM", "CNN"],
        correctAnswer: "Transformer",
        points: 25,
      },
      {
        id: "q2",
        questionText: "What does temperature control in LLM generation?",
        questionType: "MULTIPLE_CHOICE",
        options: ["Context length", "Randomness/creativity of outputs", "GPU fan speed", "Learning rate"],
        correctAnswer: "Randomness/creativity of outputs",
        points: 25,
      },
      {
        id: "q3",
        questionText: "What is Few-Shot Prompting?",
        questionType: "MULTIPLE_CHOICE",
        options: [
          "Running the model with few parameters",
          "Providing examples of input-output pairs in the prompt",
          "Fine-tuning a model on few training samples",
          "Giving a single line instruction",
        ],
        correctAnswer: "Providing examples of input-output pairs in the prompt",
        points: 25,
      },
      {
        id: "q4",
        questionText: "In RAG systems, what is the purpose of the Vector Database?",
        questionType: "MULTIPLE_CHOICE",
        options: [
          "To generate output texts",
          "To embed documents and retrieve semantic context",
          "To run PyTorch calculations",
          "To compress image inputs",
        ],
        correctAnswer: "To embed documents and retrieve semantic context",
        points: 25,
      },
    ],
  },
  {
    id: "a-2",
    title: "Smart Contract & Web3 Security Assessment",
    description: "Demonstrate understanding of Solidity safety, reentrancy vulnerabilities, ERC token standards, and Web3 connection libraries.",
    type: "QUIZ",
    hackathonId: "h-2",
    duration: 20,
    totalPoints: 100,
    passingScore: 75,
    questions: [
      {
        id: "q2-1",
        questionText: "Which modifier protects against reentrancy attacks in Solidity?",
        questionType: "MULTIPLE_CHOICE",
        options: ["view", "payable", "nonReentrant", "pure"],
        correctAnswer: "nonReentrant",
        points: 30,
      },
      {
        id: "q2-2",
        questionText: "Which ERC standard defines non-fungible tokens (NFTs)?",
        questionType: "MULTIPLE_CHOICE",
        options: ["ERC-20", "ERC-721", "ERC-1155", "ERC-777"],
        correctAnswer: "ERC-721",
        points: 30,
      },
      {
        id: "q2-3",
        questionText: "What does the gasLimit parameter define in an Ethereum transaction?",
        questionType: "MULTIPLE_CHOICE",
        options: [
          "The maximum amount of gas the sender is willing to spend",
          "The fixed cost of the transaction",
          "The speed of network confirmation",
          "The price per unit of gas",
        ],
        correctAnswer: "The maximum amount of gas the sender is willing to spend",
        points: 40,
      },
    ],
  },
];

const DEFAULT_LEADERBOARDS: Record<string, LeaderboardEntry[]> = {
  "h-1": [
    { rank: 1, name: "Alice Vance", teamName: "Neural Ninjas", score: 98, status: "Evaluated" },
    { rank: 2, name: "Bob Chen", teamName: "Vector Pioneers", score: 94, status: "Evaluated" },
    { rank: 3, name: "David Kim", teamName: "Prompt Wizards", score: 88, status: "Evaluated" },
    { rank: 4, name: "Sarah Connor", teamName: "Skynet Fixers", score: 82, status: "Evaluated" },
  ],
  "h-2": [
    { rank: 1, name: "Charlie Wright", teamName: "Solidity Masters", score: 96, status: "Evaluated" },
    { rank: 2, name: "Elena Rostova", teamName: "Web3 Knights", score: 90, status: "Evaluated" },
    { rank: 3, name: "Frank Miller", teamName: "Zero Knowledge", score: 85, status: "Evaluated" },
  ],
  "h-3": [],
};

// LocalStorage Keys
const KEYS = {
  HACKATHONS: "texesuk_hackathons",
  REGISTRATIONS: "texesuk_registrations",
  ASSESSMENTS: "texesuk_assessments",
  SUBMISSIONS: "texesuk_submissions",
  CERTIFICATES: "texesuk_certificates",
  PROFILE: "texesuk_profile",
  LEADERBOARD: "texesuk_leaderboard_",
};

// Helper to delay simulation
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Initialization helper
function initializeDB() {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem(KEYS.HACKATHONS)) {
    localStorage.setItem(KEYS.HACKATHONS, JSON.stringify(DEFAULT_HACKATHONS));
  }
  if (!localStorage.getItem(KEYS.REGISTRATIONS)) {
    localStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.ASSESSMENTS)) {
    localStorage.setItem(KEYS.ASSESSMENTS, JSON.stringify(DEFAULT_ASSESSMENTS));
  }
  if (!localStorage.getItem(KEYS.SUBMISSIONS)) {
    localStorage.setItem(KEYS.SUBMISSIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.CERTIFICATES)) {
    localStorage.setItem(KEYS.CERTIFICATES, JSON.stringify([]));
  }

  // Populate leaderboards
  Object.entries(DEFAULT_LEADERBOARDS).forEach(([hackId, entries]) => {
    const key = KEYS.LEADERBOARD + hackId;
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(entries));
    }
  });
}

// Call init
if (typeof window !== "undefined") {
  initializeDB();
}

// API Methods
export const participantApi = {
  async getProfile(userId: string): Promise<ParticipantProfile> {
    await delay(400);
    const stored = localStorage.getItem(KEYS.PROFILE + "_" + userId);
    if (stored) {
      return JSON.parse(stored);
    }
    const defaultProfile: ParticipantProfile = {
      userId,
      bio: "Aspiring software engineer excited to build next-gen apps and compete in hackathons.",
      university: "Stanford University",
      graduationYear: 2027,
      gpa: 3.85,
      resumeName: null,
      resumeUrl: null,
    };
    localStorage.setItem(KEYS.PROFILE + "_" + userId, JSON.stringify(defaultProfile));
    return defaultProfile;
  },

  async updateProfile(userId: string, data: Partial<ParticipantProfile>): Promise<ParticipantProfile> {
    await delay(600);
    const profile = await this.getProfile(userId);
    const updated = { ...profile, ...data };
    localStorage.setItem(KEYS.PROFILE + "_" + userId, JSON.stringify(updated));
    return updated;
  },

  async uploadResume(userId: string, fileName: string): Promise<ParticipantProfile> {
    await delay(1200); // Simulate upload latency
    return this.updateProfile(userId, {
      resumeName: fileName,
      resumeUrl: `/mock/resumes/${fileName}`,
    });
  },

  async deleteResume(userId: string): Promise<ParticipantProfile> {
    await delay(400);
    return this.updateProfile(userId, {
      resumeName: null,
      resumeUrl: null,
    });
  },

  async getHackathons(): Promise<Hackathon[]> {
    await delay(300);
    const data = localStorage.getItem(KEYS.HACKATHONS);
    return data ? JSON.parse(data) : [];
  },

  async getRegistrations(userId: string): Promise<HackathonRegistration[]> {
    await delay(300);
    const data = localStorage.getItem(KEYS.REGISTRATIONS);
    const list: HackathonRegistration[] = data ? JSON.parse(data) : [];
    return list.filter((r) => r.participantId === userId);
  },

  async joinHackathon(userId: string, hackathonId: string, motivation: string): Promise<HackathonRegistration> {
    await delay(600);
    const data = localStorage.getItem(KEYS.REGISTRATIONS);
    const list: HackathonRegistration[] = data ? JSON.parse(data) : [];

    const existing = list.find((r) => r.participantId === userId && r.hackathonId === hackathonId);
    if (existing) {
      return existing;
    }

    const newReg: HackathonRegistration = {
      id: `reg-${Math.random().toString(36).substring(2, 9)}`,
      hackathonId,
      participantId: userId,
      status: "CONFIRMED", // Auto-confirm for this SaaS demo workflow
      teamName: null,
      motivation,
      createdAt: new Date().toISOString(),
    };

    list.push(newReg);
    localStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify(list));

    return newReg;
  },

  async registerTeam(userId: string, hackathonId: string, teamName: string, members: string[]): Promise<HackathonRegistration> {
    await delay(500);
    const data = localStorage.getItem(KEYS.REGISTRATIONS);
    const list: HackathonRegistration[] = data ? JSON.parse(data) : [];

    const idx = list.findIndex((r) => r.participantId === userId && r.hackathonId === hackathonId);
    if (idx === -1) {
      throw new Error("You must register for the hackathon before creating a team");
    }

    list[idx].teamName = teamName;
    localStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify(list));

    return list[idx];
  },

  async getAssessments(hackathonId?: string): Promise<Assessment[]> {
    await delay(300);
    const data = localStorage.getItem(KEYS.ASSESSMENTS);
    const list: Assessment[] = data ? JSON.parse(data) : [];
    if (hackathonId) {
      return list.filter((a) => a.hackathonId === hackathonId);
    }
    return list;
  },

  async getSubmissions(userId: string): Promise<Submission[]> {
    await delay(300);
    const data = localStorage.getItem(KEYS.SUBMISSIONS);
    const list: Submission[] = data ? JSON.parse(data) : [];
    return list.filter((s) => s.participantId === userId);
  },

  async startAssessment(userId: string, assessmentId: string): Promise<Submission> {
    await delay(500);
    const data = localStorage.getItem(KEYS.SUBMISSIONS);
    const list: Submission[] = data ? JSON.parse(data) : [];

    const existing = list.find((s) => s.participantId === userId && s.assessmentId === assessmentId);
    if (existing) {
      return existing;
    }

    const newSub: Submission = {
      id: `sub-${Math.random().toString(36).substring(2, 9)}`,
      assessmentId,
      participantId: userId,
      status: "DRAFT",
      score: null,
      feedback: null,
      answers: {},
      submittedAt: null,
    };

    list.push(newSub);
    localStorage.setItem(KEYS.SUBMISSIONS, JSON.stringify(list));
    return newSub;
  },

  async submitAssessment(
    userId: string,
    submissionId: string,
    answers: Record<string, string>,
    userFullName: string
  ): Promise<Submission> {
    await delay(800);
    const subData = localStorage.getItem(KEYS.SUBMISSIONS);
    const submissions: Submission[] = subData ? JSON.parse(subData) : [];

    const idx = submissions.findIndex((s) => s.id === submissionId && s.participantId === userId);
    if (idx === -1) {
      throw new Error("Submission not found");
    }

    const submission = submissions[idx];
    const assessments = await this.getAssessments();
    const assessment = assessments.find((a) => a.id === submission.assessmentId);

    if (!assessment) {
      throw new Error("Assessment not found");
    }

    // Auto-grade calculation
    let correctCount = 0;
    assessment.questions.forEach((q) => {
      const userAnswer = answers[q.id];
      if (userAnswer && userAnswer.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
        correctCount += 1;
      }
    });

    const questionCount = assessment.questions.length;
    const score = Math.round((correctCount / questionCount) * 100);
    const passed = score >= assessment.passingScore;

    submission.status = "GRADED";
    submission.score = score;
    submission.answers = answers;
    submission.submittedAt = new Date().toISOString();
    submission.feedback = passed
      ? `Congratulations! You passed the assessment with a score of ${score}%. Excellent performance.`
      : `You scored ${score}%, which is below the passing score of ${assessment.passingScore}%. We recommend reviewing the materials and trying again in future opportunities.`;

    submissions[idx] = submission;
    localStorage.setItem(KEYS.SUBMISSIONS, JSON.stringify(submissions));

    // Update Leaderboard
    const leaderboardKey = KEYS.LEADERBOARD + assessment.hackathonId;
    const leaderboardData = localStorage.getItem(leaderboardKey);
    const leaderboard: LeaderboardEntry[] = leaderboardData ? JSON.parse(leaderboardData) : [];

    // Find if user already exists in leaderboard
    const regData = localStorage.getItem(KEYS.REGISTRATIONS);
    const registrations: HackathonRegistration[] = regData ? JSON.parse(regData) : [];
    const userReg = registrations.find((r) => r.participantId === userId && r.hackathonId === assessment.hackathonId);
    const teamName = userReg ? userReg.teamName : null;

    const userEntryIdx = leaderboard.findIndex((entry) => entry.name === userFullName);
    if (userEntryIdx !== -1) {
      leaderboard[userEntryIdx].score = Math.max(leaderboard[userEntryIdx].score, score);
      leaderboard[userEntryIdx].teamName = teamName;
    } else {
      leaderboard.push({
        rank: 0, // Recalculated below
        name: userFullName,
        teamName,
        score,
        status: "Evaluated",
      });
    }

    // Sort and assign ranks
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard.forEach((entry, index) => {
      entry.rank = index + 1;
    });

    localStorage.setItem(leaderboardKey, JSON.stringify(leaderboard));

    // Generate Certificate if passed
    if (passed) {
      const certData = localStorage.getItem(KEYS.CERTIFICATES);
      const certificates: Certificate[] = certData ? JSON.parse(certData) : [];

      const hackathons = await this.getHackathons();
      const hackathon = hackathons.find((h) => h.id === assessment.hackathonId);
      const hackTitle = hackathon ? hackathon.title : "Hackathon Challenge";

      const certExists = certificates.some((c) => c.userId === userId && c.title.includes(hackTitle));

      if (!certExists) {
        certificates.push({
          id: `cert-${Math.random().toString(36).substring(2, 9)}`,
          userId,
          title: `Certificate of Completion - ${hackTitle}`,
          description: `Successfully completed the official coding assessment and hackathon milestone challenge for the ${hackTitle} with a score of ${score}%.`,
          issuedAt: new Date().toISOString(),
          fileUrl: `/mock/certificates/${submission.id}.pdf`,
          issuerName: "Texesuk Accreditation Committee",
        });
        localStorage.setItem(KEYS.CERTIFICATES, JSON.stringify(certificates));
      }
    }

    return submission;
  },

  async getLeaderboard(hackathonId: string): Promise<LeaderboardEntry[]> {
    await delay(400);
    const key = KEYS.LEADERBOARD + hackathonId;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  async getCertificates(userId: string): Promise<Certificate[]> {
    await delay(300);
    const data = localStorage.getItem(KEYS.CERTIFICATES);
    const list: Certificate[] = data ? JSON.parse(data) : [];
    return list.filter((c) => c.userId === userId);
  },
};
