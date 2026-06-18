"use client";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    // Outer Wrapper: Takes up full viewport height (min-h-screen) and centers content
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {/* The Login Card: White background, padding (p-8), rounded corners, and a subtle shadow */}
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg space-y-6">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Welcome Back
          </h1>
          <p className="mt-2 text-gray-500">Sign in to your account</p>
        </div>

        {/* Buttons Container: space-y-4 adds vertical margin between the buttons automatically */}
        <div className="space-y-4 mt-8">
          {/* Google Button Placeholder */}
          {/* Google Button Update */}
          <button
            onClick={() => signIn("google", {callbackUrl: '/home'})}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors font-medium"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          {/* LinkedIn Button Update */}
          <button
            onClick={() => signIn("linkedin", {callbackUrl: '/home'})}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 border border-transparent rounded-md text-white bg-[#0A66C2] hover:bg-[#004182] transition-colors font-medium"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                clipRule="evenodd"
              />
            </svg>
            Continue with LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}
