
import { useEffect, useState } from "react";
import { BookOpen, Plus, ArrowUpRight, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getCourses, createCourse } from "../services/api";
import type { Course } from "../services/api";

function Courses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCourses() {
    try {
      setError("");
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      setError("Could not load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function handleCreateCourse(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter a course name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const newCourse = await createCourse({
        name: name.trim(),
        description: description.trim(),
      });

      setCourses((current) => [...current, newCourse]);
      setName("");
      setDescription("");
      setShowForm(false);
      setSuccess("Course created successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create course."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Sidebar />

      <div className="min-h-screen bg-[#0b0d12] p-8 text-slate-100 lg:ml-64">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">
                Workspace / Learning
              </p>
              <h1 className="mt-2 text-3xl font-bold">My Courses</h1>
              <p className="mt-2 text-slate-400">
                Manage your courses and track your learning progress.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(true);
                setError("");
                setSuccess("");
              }}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500"
            >
              <Plus size={18} />
              Add Course
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
              {success}
            </div>
          )}

          {showForm && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#121722] p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Create a new course</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-slate-400 hover:text-white"
                  aria-label="Close form"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateCourse} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Course name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Data Structures and Algorithms"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0b0d12] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What will you be studying in this course?"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0b0d12] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? "Creating..." : "Create Course"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="mt-10">
            {loading ? (
              <p className="text-center text-slate-400">
                Loading courses...
              </p>
            ) : courses.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#121722] p-10 text-center">
                <BookOpen className="mx-auto text-slate-500" size={36} />
                <h2 className="mt-4 text-lg font-semibold">No courses yet</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Add your first course to get started.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 xl:grid-cols-3">
                {courses.map((course, index) => {
                  const colors = [
                    "bg-blue-500",
                    "bg-violet-500",
                    "bg-emerald-500",
                    "bg-orange-500",
                  ];

                  return (
                    <div
                      key={course.id}
                      className="rounded-2xl border border-white/10 bg-[#121722] p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`rounded-xl ${colors[index % colors.length]} bg-opacity-20 p-3`}
                        >
                          <BookOpen className="text-blue-300" size={24} />
                        </div>

                        <button
                          onClick={() => navigate("/tutor")}
                          aria-label={`Study ${course.name}`}
                          className="text-slate-500 hover:text-white"
                        >
                          <ArrowUpRight size={20} />
                        </button>
                      </div>

                      <h2 className="mt-6 text-lg font-semibold">
                        {course.name}
                      </h2>

                      <p className="mt-4 text-sm leading-6 text-slate-400">
                        {course.description || "Your study workspace"}
                      </p>

                      <button
                        onClick={() => navigate("/tutor")}
                        className="mt-7 text-sm font-medium text-blue-400 hover:text-blue-300"
                      >
                        Start studying →
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Courses;
