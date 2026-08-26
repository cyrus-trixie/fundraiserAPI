"use client";

import { useState } from "react";
import { API_BASE_URL } from "./config";

const CATEGORIES = ["Education", "Health", "Environment", "Community", "Other"];

export default function Home() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    goal: "",
    category: CATEGORIES[0],
  });

  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [fundraisers, setFundraisers] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const payload = {
      title: form.title,
      description: form.description,
      goal: Number(form.goal),
      category: form.category,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/fundraisers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const data = await res.json();

      // Fall back to the submitted payload if the backend response
      // doesn't include the fundraiser object directly.
      setFundraisers((prev) => [data.fundraiser ?? data ?? payload, ...prev]);
      setStatus("success");
      setForm({ title: "", description: "", goal: "", category: CATEGORIES[0] });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong");
    }
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-xl">
        <h1 className="text-2xl font-semibold text-gray-900">Create a Fundraiser</h1>
        <p className="mt-1 text-sm text-gray-500">
          This form posts to{" "}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-gray-700">
            POST {API_BASE_URL}/api/fundraisers
          </code>
          . Update the URL in <code>app/config.js</code> to point at your own backend.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Help build a school"
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="We need funds to build classrooms."
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="goal" className="block text-sm font-medium text-gray-700">
              Goal amount
            </label>
            <input
              id="goal"
              name="goal"
              type="number"
              min="0"
              required
              value={form.goal}
              onChange={handleChange}
              placeholder="500000"
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Creating..." : "Create Fundraiser"}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-600">Fundraiser created successfully.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600">Error: {errorMessage}</p>
          )}
        </form>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-gray-900">Created Fundraisers</h2>

          {fundraisers.length === 0 ? (
            <p className="mt-2 text-sm text-gray-500">
              Nothing here yet. Submit the form above once your backend is running.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {fundraisers.map((f, i) => (
                <li
                  key={f.id ?? i}
                  className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="font-medium text-gray-900">{f.title}</h3>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                      {f.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">{f.description}</p>
                  <p className="mt-2 text-sm font-medium text-gray-900">
                    Goal: {Number(f.goal).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
