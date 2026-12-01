"use client";

import React, { useState } from "react";
import {
  Play,
  Info,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Shield,
} from "lucide-react";

export default function SignInPage() {
  const [identifier, setIdentifier] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showSignUp, setShowSignUp] = useState(false);

  const handleFillDemo = () => {
    setIdentifier("demo@streamtube.com");
    setPassword("password123");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
      {/* Brand & Heading */}
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-8 w-11 items-center justify-center rounded-lg bg-red-700 text-white shadow-sm">
          <Play className="h-4 w-4 fill-current" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
          Sign In
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          to continue to StreamTube
        </p>
      </div>

      {/* Demo Account Box */}
      <button
        type="button"
        onClick={handleFillDemo}
        className="mb-6 flex w-full items-center gap-3 rounded-xl bg-neutral-100 px-4 py-3.5 text-left transition-colors hover:bg-neutral-200/70"
      >
        <Info className="h-5 w-5 shrink-0 text-red-700" />
        <div>
          <p className="text-sm font-semibold text-neutral-800">
            Demo Account
            <span className="text-xs font-bold text-red-700">
              (CLICK TO FILL)
            </span>
          </p>
          <p className="mt-0.5 text-xs text-neutral-500">
            demo@streamtube.com • password123
          </p>
        </div>
      </button>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        {showSignUp && (
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs font-semibold text-neutral-800"
            >
              Full Name
            </label>
            <div className="flex items-center gap-2.5 rounded-xl bg-neutral-100 px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-red-700/20">
              <User className="h-4 w-4 shrink-0 text-neutral-400" />
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Mitchell"
                className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
          </div>
        )}
        {/* Email or Phone */}
        <div>
          <label
            htmlFor="identifier"
            className="mb-1.5 block text-xs font-semibold text-neutral-700"
          >
            Email or Phone
          </label>
          <div className="flex items-center gap-2.5 rounded-xl bg-neutral-100 px-3.5 py-3 focus-within:ring-2 focus-within:ring-red-700/20">
            <Mail className="h-4 w-4 shrink-0 text-neutral-500" />
            <input
              id="identifier"
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. user@example.com"
              className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Password & Confirm */}
        {showSignUp ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-semibold text-neutral-800"
              >
                Password
              </label>
              <div className="flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5 focus-within:ring-2 focus-within:ring-red-700/20">
                <Lock className="h-4 w-4 shrink-0 text-neutral-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-w-0 bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="shrink-0 text-neutral-500 hover:text-neutral-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-xs font-semibold text-neutral-800"
              >
                Confirm
              </label>
              <div className="flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5 focus-within:ring-2 focus-within:ring-red-700/20">
                <Shield className="h-4 w-4 shrink-0 text-neutral-400" />
                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-w-0 bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label="Toggle confirm password visibility"
                  className="shrink-0 text-neutral-500 hover:text-neutral-700"
                >
                  {showConfirm ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-semibold text-neutral-700"
            >
              Password
            </label>
            <div className="flex items-center gap-2.5 rounded-xl bg-neutral-100 px-3.5 py-3 focus-within:ring-2 focus-within:ring-red-700/20">
              <Lock className="h-4 w-4 shrink-0 text-neutral-500" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="shrink-0 text-neutral-500 hover:text-neutral-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between pt-0.5">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-neutral-200 bg-neutral-100 accent-red-700"
            />
            <span>Remember me</span>
          </label>

          <a
            href="#"
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            Forgot password?
          </a>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-red-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-800"
        >
          Sign In
        </button>
      </form>

      {/* Divider */}
      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-neutral-200" />
        <span className="text-xs font-medium uppercase text-neutral-400">
          OR
        </span>
        <div className="h-px flex-1 bg-neutral-200" />
      </div>

      {/* Sign Up Link */}
      <p className="mt-7 text-center text-sm text-neutral-500">
        Don&apos;t have an account?
        <button
          type="button"
          onClick={() => setShowSignUp(!showSignUp)}
          className="font-semibold text-red-700 hover:underline"
        >
          {showSignUp ? "Sign In" : "Sign Up"}
        </button>
      </p>
    </div>
  );
}
