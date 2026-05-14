import { useState } from "react";
import type { Job, JobStatus } from "./types/Job";

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<JobStatus>("Applied");

  function handleAddJob(e: React.FormEvent) {
    e.preventDefault();

    if (!company.trim() || !role.trim()) return;

    const newJob: Job = {
      id: Date.now().toString(),
      company: company.trim(),
      role: role.trim(),
      status,
      date: new Date().toLocaleDateString(),
    };

    setJobs((prev) => [newJob, ...prev]);

    setCompany("");
    setRole("");
    setStatus("Applied");
  }

  function handleDeleteJob(id: string) {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  }

  function getStatusStyle(status: JobStatus) {
    const styles: Record<JobStatus, string> = {
      Applied: "bg-blue-100 text-blue-700",
      Interview: "bg-yellow-100 text-yellow-700",
      Offer: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
    };

    return styles[status];
  }

  function getDotColor(status: JobStatus) {
    const dots: Record<JobStatus, string> = {
      Applied: "bg-blue-500",
      Interview: "bg-yellow-500",
      Offer: "bg-green-500",
      Rejected: "bg-red-500",
    };

    return dots[status];
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-6">
        <h1 className="text-4xl font-bold text-gray-800">
          CareerFlow
        </h1>
        <p className="text-gray-500">
          Track your job applications like a pro
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleAddJob}
        className="bg-white p-6 rounded-2xl shadow max-w-5xl mx-auto mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as JobStatus)}
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>

        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Application
        </button>
      </form>

      {/* JOB LIST */}
      <div className="max-w-5xl mx-auto grid gap-4">

        {jobs.length === 0 ? (
          <p className="text-gray-500 text-center">
            No applications yet. Start tracking your journey 🚀
          </p>
        ) : (
          jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white p-5 rounded-2xl shadow flex justify-between items-start"
            >
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {job.company}
                </h2>

                <p className="text-gray-600">{job.role}</p>

                {/* STATUS BADGE */}
                <span
                  className={`inline-flex items-center gap-2 mt-2 text-xs px-3 py-1 rounded-full font-medium ${getStatusStyle(
                    job.status
                  )}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${getDotColor(job.status)}`}
                  />
                  {job.status}
                </span>

                <p className="text-sm text-gray-400 mt-2">
                  Applied: {job.date}
                </p>
              </div>

              <button
                onClick={() => handleDeleteJob(job.id)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}