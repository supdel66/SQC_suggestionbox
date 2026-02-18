"use client";

import Image from "next/image";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [suggestion, setSuggestion] = useState("");
  const [category, setCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestion.trim() || !category) return;

    setIsSubmitting(true);
    setError("");
    
    try {
      // Insert suggestion into Supabase
      const { error: supabaseError, data, status, statusText } = await supabase
        .from('sqc_suggestion')
        .insert([
          { suggestion: `${suggestion}`,
            category: `${category}`, }
        ])
        .select();

      if (supabaseError) {
        console.error('Supabase error:', supabaseError);
        setError(supabaseError.message || 'Failed to submit suggestion. Please try again.');
        return;
      }
      if (status && status !== 201) {
        console.error('Supabase status:', status, statusText);
        setError(`Supabase error: ${statusText || status}`);
        return;
      }
      if (!data) {
        console.error('Supabase insert returned no data:', { data, status, statusText });
        setError('No data returned from Supabase.');
        return;
      }
      setSubmitted(true);
      setSuggestion("");
      setCategory("");

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      console.error('Error submitting suggestion:', err);
      setError(err?.message || JSON.stringify(err) || "Failed to submit suggestion. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <main className="max-w-2xl mx-auto">
        {/* Banner */}
        <div className="rounded-t-2xl overflow-hidden card-shadow">
          <Image
            src="/bannersqc.png"
            alt="Student Quality Circle - Khwopa College of Engineering"
            width={800}
            height={200}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-b-2xl card-shadow p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">
              Student Quality Circle
            </h1>
            <h2 className="text-lg md:text-xl font-semibold text-blue-700 mb-1">
              Khwopa College of Engineering
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="text-blue-600 font-medium text-lg">Anonymous Suggestion Box</span>
            
            </div>
            
          </div>

          {/* Anonymous Badge */}
         

          {/* Success Message */}
          {submitted && (
            <div className="mb-6 bg-green-50 border border-green-300 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-medium">
                Thank you! Your suggestion has been submitted successfully.
              </span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-lg flex items-center gap-3">
              <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-medium">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category Selection */}
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-700 bg-white focus:border-blue-500 transition-colors"
                required
              >
                <option value="">Select a category...</option>
                <option value="academics">📚 Academics & Curriculum</option>
                <option value="infrastructure">🏗️ Infrastructure & Facilities</option>
                <option value="events">🎉 Events & Activities</option>
                <option value="faculty">👨‍🏫 Faculty & Teaching</option>
                <option value="library">📖 Library & Resources</option>
                <option value="canteen">🍽️ Canteen & Food</option>
                <option value="sports">⚽ Sports & Recreation</option>
                <option value="administration">🏛️ Administration</option>
                <option value="other">💡 Other Suggestions</option>
              </select>
            </div>

            {/* Suggestion Textarea */}
            <div>
              <label
                htmlFor="suggestion"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Your Suggestion <span className="text-red-500">*</span>
              </label>
              <textarea
                id="suggestion"
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="Share your thoughts, ideas, or suggestions here... Be constructive and specific for the best impact!"
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-700 resize-none focus:border-blue-500 transition-colors"
                required
                minLength={10}
              />
              <p className="text-xs text-gray-500 mt-1">
                Minimum 10 characters required
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !suggestion.trim() || !category}
              className="w-full btn-primary text-white font-semibold py-4 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  Submit Suggestion
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              Made by{" "}
              <span className="font-semibold text-blue-600">
                Student Quality Circle
              </span>
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Khwopa College of Engineering, Bhaktapur
            </p>
          </div>
        </div>
      </main>

      {/* Floating Action Button with Logo */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center overflow-hidden group"
          title="Scroll to top"
        >
          <Image
            src="/banner.svg"
            alt="SQC Logo"
            width={50}
            height={50}
            className="w-12 h-12 object-contain"
          />
        </button>
      </div>
    </div>
  );
}
