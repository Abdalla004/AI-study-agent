import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  MessageSquare,
  FileText,
  ClipboardList,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Plus,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import { getCourses } from "../services/api";
import type { Course } from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (err) {
        console.error("Failed to load courses:", err);
        setError("Unable to load your courses. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadCourses();
  }, []);

  function startStudying() {
    if (courses.length > 0) {
      navigate("/tutor");
    } else {
      navigate("/courses");
    }
  }

  const stats = [
    {
      label: "Active courses",
      value: loading ? "..." : String(courses.length).padStart(2, "0"),
      icon: BookOpen,
    },
    {
      label: "Study sessions",
      value: "—",
      icon: ClipboardList,
    },
    {
      label: "Quizzes completed",
      value: "—",
      icon: ClipboardList,
    },
    {
      label: "Study materials",
      value: "—",
      icon: FileText,
    },
  ];

  const courseColors = [
    "bg-blue-500",
    "bg-violet-500",
    "bg-emerald-500",
    "bg-orange-500",
  ];

  return (
    <div className="min-h-screen bg-[#0b0d12] text-slate-100">
      <Sidebar />

      <main className="lg:ml-64">
        <header className="flex h-20 items-center justify-between border-b border-white/10 px-6 lg:px-10">
          <div>
            <p className="text-sm text-slate-500">
              Workspace / Overview
            </p>
            <h2 className="mt-1 text-xl font-semibold">Dashboard</h2>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold">
            A
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-8 p-6 lg:p-10">
          {/* Welcome section */}
          <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-600/20 via-[#17243d] to-[#111827] p-8 lg:p-10">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-blue-300">
                <Sparkles size={17} />
                YOUR PERSONAL AI STUDY ASSISTANT
              </div>

              <h3 className="text-3xl font-bold leading-tight lg:text-4xl">
                Learn smarter.
                <br />
                Study with confidence.
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                Upload your course materials, ask questions, generate quizzes,
                and turn your study sessions into real progress.
              </p>

              <button
                onClick={startStudying}
                className="mt-7 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
              >
                <MessageSquare size={17} />
                Start studying
                <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="absolute -bottom-12 -right-8 hidden text-blue-400/10 sm:block">
              <BookOpen size={280} />
            </div>
          </section>

          {/* Overview statistics */}
          <section>
            <div className="mb-5">
              <h3 className="text-lg font-semibold">Your overview</h3>
              <p className="mt-1 text-sm text-slate-500">
                A snapshot of your learning activity
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-[#121722] p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <stat.icon size={19} className="text-blue-400" />
                  </div>

                  <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Courses */}
          <section>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">My courses</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Continue where you left off
                </p>
              </div>

              <button
                onClick={() => navigate("/courses")}
                className="text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                View all
              </button>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-white/10 bg-[#121722] p-8 text-center text-slate-400">
                Loading your courses...
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-500/20 bg-[#121722] p-8 text-center text-red-400">
                {error}
              </div>
            ) : courses.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#121722] p-8 text-center">
                <BookOpen className="mx-auto text-slate-500" size={32} />
                <h4 className="mt-4 font-semibold">No courses yet</h4>
                <p className="mt-2 text-sm text-slate-500">
                  Add your first course to start studying.
                </p>

                <button
                  onClick={() => navigate("/courses")}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500"
                >
                  Add a course
                </button>
              </div>
            ) : (
              <div className="grid gap-4 xl:grid-cols-3">
                {courses.map((course, index) => (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-white/10 bg-[#121722] p-6 transition hover:border-blue-500/40"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          courseColors[index % courseColors.length]
                        } bg-opacity-20 text-sm font-bold text-white`}
                      >
                        {course.name.slice(0, 2).toUpperCase()}
                      </div>

                      <button
                        onClick={startStudying}
                        aria-label={`Study ${course.name}`}
                        className="text-slate-500 hover:text-white"
                      >
                        <ArrowUpRight size={19} />
                      </button>
                    </div>

                    <h4 className="mt-5 font-semibold">{course.name}</h4>

                    <p className="mt-2 text-sm text-slate-500">
                      {course.description || "Your study workspace"}
                    </p>

                    <button
                      onClick={startStudying}
                      className="mt-6 text-sm font-medium text-blue-400 hover:text-blue-300"
                    >
                      Start studying →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Study session section */}
          <section>
            <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-600/10 to-[#121722] p-6">
              <div className="flex items-center gap-2 text-blue-400">
                <GraduationCap size={21} />
                <span className="text-sm font-semibold">Study smarter</span>
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                Your next study session starts here.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                Ask your AI tutor to explain difficult concepts, summarize
                lecture notes, or generate practice questions from your
                uploaded materials.
              </p>

              <button
                onClick={startStudying}
                className="mt-6 flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-300 hover:bg-blue-500/20"
              >
                <Plus size={17} />
                Start a study session
              </button>
            </div>
          </section>

          <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-600">
            StudyAI · Your personal AI learning companion
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;