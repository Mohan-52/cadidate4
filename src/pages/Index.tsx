import { HeaderSection } from "@/components/report/HeaderSection";
import { ScoreAnalytics } from "@/components/report/ScoreAnalytics";
import { InterviewSection } from "@/components/report/InterviewSection";
import { StrengthsAndImprovements } from "@/components/report/StrengthsAndImprovements";
import { InterviewerInsights } from "@/components/report/InterviewerInsights";
import { ResourcesSection } from "@/components/report/ResourcesSection";

const candidateData = {
  name: "Aditi Rauthan",
  recommendation: "Strong Hire",
  overallScore: 167,
  codingScore: 120,
  dsaScore: 9,
  resumeUrl:
    "https://nw-forms-backend-media-static.s3.ap-south-1.amazonaws.com/ccbp_prod/media/upload/resume/1762536310850_OnCampus4thyrResume-1_aa56c765-a285-4bbb-b7ac-9d1bd718682f.pdf",
  topinReportUrl:
    "https://config.topin.tech/candidate-statistics/9ed71c30-dc7b-4d83-903e-6494a9c9fb1f/623f4691-502c-45df-93eb-31205be1c938",
};

const tr1Data = {
  type: "dsa" as const,
  title: "TR1 – DSA Interview",
  subtitle: "Advanced Array & Subarray Problems | Optimal Thinking",
  interviewer: "Megha Gupta",
  duration: "1 Hour 16 Minutes",
  focusAreas: [
    "Arrays",
    "Prefix Sum",
    "Hashing",
    "Subarray Patterns",
    "Edge-Case Handling",
    "Optimization",
  ],
  questions: [
    "Longest Subarray of 1s After Deleting One Element",
    "Count Prime Gap Balanced Subarrays",
  ],
  insights: [
    {
      title: "High-Level Problem Solving",
      description:
        "Aditi demonstrated strong reasoning skills and the ability to handle complex array + prefix sum-based problems confidently.",
    },
    {
      title: "Structured Optimization",
      description:
        "Converted brute-force approaches into optimal solutions using hashing and prefix computation patterns.",
    },
    {
      title: "Strong Communication",
      description:
        "Explained thought process clearly, walking through each step and edge case with high clarity.",
    },
  ],
  recordingTitle: "NxtWave Employability – DSA Interview",
  recordingSubtitle: "Aditi Rauthan – Recording Session",
  recordingUrl:
    "https://drive.google.com/file/d/1_pkH-bFYwLr0t2ZCTmIF_HjhqQsecx-J/view?usp=sharing",
};

const tr2Data = {
  type: "technical" as const,
  title: "TR2 – Technical & System Interview",
  subtitle: "Full Stack | Real Projects | Scalable Thinking",
  interviewer: "Disha",
  duration: "1 Hour",
  focusAreas: [
    "DSA (arrays, prefix sum, subarrays)",
    "Semantic HTML & Responsive CSS",
    "JavaScript + React (Hooks, Optimization, React Query)",
    "Node + Express concepts",
    "Database modeling (MongoDB)",
    "System Behavior & Edge Cases",
    "OOPS and CS fundamentals",
  ],
  questions: [
    "Explain MongoDB data modeling for users, vendors, and bookings.",
    "Handle failure case when payment succeeds but booking fails.",
    "Solve: longest subarray with equal 0s and 1s (optimized).",
    "Frontend performance optimization for large vendor lists.",
    "Explain difference: abstract class vs interface + middleware use in Express.",
  ],
  insights: [
    {
      title: "Strong Full-Stack Knowledge",
      description:
        "Aditi showed confidence in React, backend workflows, MongoDB schema design, and real-world API interactions.",
    },
    {
      title: "Practical Engineering Thinking",
      description:
        "Handled edge cases like payment failure/bookings mismatch with maturity and understanding of reliability patterns.",
    },
    {
      title: "DSA Proficiency",
      description:
        "Efficiently solved prefix-sum-heavy problems with clear explanations and time-space reasoning.",
    },
  ],
  recordingTitle: "NxtWave Employability – Technical Interview Round 2",
  recordingSubtitle: "Aditi Rauthan – Recording Session",
  recordingUrl:
    "https://drive.google.com/file/d/1Sxxu-ZEVM_oR1mh5_Mj5WV3WeH_Y5xsu/view?usp=sharing",
};

const strengths = [
  "Excellent command over prefix-sum, hashing, and subarray techniques.",
  "Strong frontend skills with React, hooks, performance optimization, and React Query.",
  "Clear understanding of backend flows including payments, error handling, and middleware.",
  "Good understanding of database design and relationships in MongoDB.",
  "Communicates complex ideas clearly with structured reasoning.",
];

const improvements = [
  "Expand DSA depth into DP, sliding window, and graph patterns.",
  "Improve backend scalability strategies with caching and distributed systems.",
  "Enhance React performance patterns such as memoization and virtualization.",
  "Gain more exposure to advanced system design concepts.",
];

const resources = [
  {
    title: "Candidate Resume",
    description: "Full resume with education, skills, and experience details",
    url: candidateData.resumeUrl,
    type: "resume" as const,
  },
  {
    title: "Topin Tech Report",
    description: "Comprehensive assessment and statistics from Topin platform",
    url: candidateData.topinReportUrl,
    type: "report" as const,
  },
  {
    title: "DSA Interview Recording",
    description: "TR1 Interview Recording",
    url: tr1Data.recordingUrl,
    type: "recording" as const,
  },
  {
    title: "Technical Interview Recording",
    description: "TR2 Interview Recording",
    url: tr2Data.recordingUrl,
    type: "recording" as const,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <HeaderSection
          candidateName={candidateData.name}
          recommendation={candidateData.recommendation}
          overallScore={candidateData.overallScore}
          resumeUrl={candidateData.resumeUrl}
          topinReportUrl={candidateData.topinReportUrl}
        />

        <div className="mt-8 space-y-8">
          <ScoreAnalytics
            overallScore={candidateData.overallScore}
            codingScore={candidateData.codingScore}
            dsaScore={candidateData.dsaScore}
          />

          <InterviewSection {...tr1Data} />
          <InterviewSection {...tr2Data} />

          <StrengthsAndImprovements
            strengths={strengths}
            improvements={improvements}
          />

          <InterviewerInsights
            hiringSignal="Strong Hire"
            confidenceLevel="High (94%)"
            industryReadiness="Production Ready"
            summary="Aditi Rauthan displayed exceptional problem-solving skills, strong frontend and backend depth, and the ability to think through real-world system scenarios. Her clarity, domain understanding, and structured communication make her a highly capable full-stack engineer. Both interviewers confidently recommend her as a Strong Hire."
          />

          <ResourcesSection resources={resources} />
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Report generated by NxtWave Employability Assessment Platform
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Confidential – For authorized hiring partners only
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
