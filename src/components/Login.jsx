import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FiMail,
  FiLock,
  FiUser,
  FiPhone,
  FiArrowLeft,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    address: "",
    identifier: "",
    otp: "",
    newPassword: "",
    resetConfirmPassword: "",
  });
  
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register, forgotPassword, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle change function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await login({
        loginId: formData.identifier,
        password: formData.password,
      });

      if (result.success) {
        const from = location.state?.from || "/";
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }

    setLoading(false);
  };

  // Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const result = await register(formData);

      if (result.success) {
        navigate("/");
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }

    setLoading(false);
  };

  // Handle Forgot Password
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await forgotPassword(formData.identifier);

      if (result.success) {
        setSuccessMessage(result.message);
        setIsResetPassword(true);
        setIsForgotPassword(false);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }

    setLoading(false);
  };

  // Handle Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.newPassword !== formData.resetConfirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const result = await resetPassword({
        identifier: formData.identifier,
        otp: formData.otp,
        newPassword: formData.newPassword,
        confirmPassword: formData.resetConfirmPassword,
      });

      if (result.success) {
        setSuccessMessage(result.message);
        setTimeout(() => {
          setIsResetPassword(false);
          setIsLogin(true);
        }, 2000);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }

    setLoading(false);
  };

  // Toggle between login/signup
  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      username: "",
      email: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      address: "",
      identifier: "",
      otp: "",
      newPassword: "",
      resetConfirmPassword: "",
    });
    setError("");
    setSuccessMessage("");
  };

  // Forgot password flow reset function
  const resetFlow = () => {
    setIsForgotPassword(false);
    setIsResetPassword(false);
    setFormData(prev => ({
      ...prev,
      otp: "",
      newPassword: "",
      resetConfirmPassword: ""
    }));
    setError("");
    setSuccessMessage("");
  };

  // Back to forgot password
  const backToForgotPassword = () => {
    setIsResetPassword(false);
    setIsForgotPassword(true);
    setFormData(prev => ({
      ...prev,
      otp: "",
      newPassword: "",
      resetConfirmPassword: ""
    }));
  };

  if (isForgotPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
          <button
            onClick={resetFlow}
            className="flex items-center text-amber-600 mb-4"
          >
            <FiArrowLeft className="mr-2" /> Back to Login
          </button>

          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-amber-900">
              Forgot Password
            </h2>
            <p className="mt-2 text-center text-sm text-amber-600">
              Enter your email, username, or phone number to receive OTP
            </p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              {successMessage}
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleForgotPassword}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="h-5 w-5 text-amber-500" />
              </div>
              <input
                name="identifier"
                type="text"
                required
                className="appearance-none rounded-lg relative block w-full pl-10 pr-3 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                placeholder="Email, username, or phone number"
                value={formData.identifier}
                onChange={handleChange}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (isResetPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
          <button
            onClick={backToForgotPassword}
            className="flex items-center text-amber-600 mb-4"
          >
            <FiArrowLeft className="mr-2" /> Back
          </button>

          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-amber-900">
              Reset Password
            </h2>
            <p className="mt-2 text-center text-sm text-amber-600">
              Enter OTP and new password
            </p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              {successMessage}
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleResetPassword}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="h-5 w-5 text-amber-500" />
              </div>
              <input
                name="otp"
                type="text"
                required
                className="appearance-none rounded-lg relative block w-full pl-10 pr-3 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                placeholder="Enter OTP"
                value={formData.otp}
                onChange={handleChange}
              />
            </div>

            {/* New Password Field - Direct Code */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="h-5 w-5 text-amber-500" />
              </div>
              <input
                name="newPassword"
                type={showNewPassword ? "text" : "password"}
                required
                className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="New Password"
                value={formData.newPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? (
                  <FiEyeOff className="h-5 w-5 text-amber-500" />
                ) : (
                  <FiEye className="h-5 w-5 text-amber-500" />
                )}
              </button>
            </div>

            {/* Confirm New Password Field - Direct Code */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="h-5 w-5 text-amber-500" />
              </div>
              <input
                name="resetConfirmPassword"
                type={showResetConfirmPassword ? "text" : "password"}
                required
                className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Confirm New Password"
                value={formData.resetConfirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowResetConfirmPassword(!showResetConfirmPassword)}
              >
                {showResetConfirmPassword ? (
                  <FiEyeOff className="h-5 w-5 text-amber-500" />
                ) : (
                  <FiEye className="h-5 w-5 text-amber-500" />
                )}
              </button>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-amber-900">
            {isLogin ? "Sign in to your account" : "Create new account"}
          </h2>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {successMessage}
          </div>
        )}

        <form
          className="mt-8 space-y-6"
          onSubmit={isLogin ? handleLogin : handleRegister}
        >
          {!isLogin && (
            <>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="h-5 w-5 text-amber-500" />
                </div>
                <input
                  name="username"
                  type="text"
                  required
                  className="appearance-none rounded-lg relative block w-full pl-10 pr-3 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiPhone className="h-5 w-5 text-amber-500" />
                </div>
                <input
                  name="mobile"
                  type="tel"
                  required
                  className="appearance-none rounded-lg relative block w-full pl-10 pr-3 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiMail className="h-5 w-5 text-amber-500" />
            </div>
            <input
              name="identifier"
              type="text"
              required
              className="appearance-none rounded-lg relative block w-full pl-10 pr-3 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Email, Username or Mobile"
              value={formData.identifier}
              onChange={handleChange}
            />
          </div>

          {/* Password Field - Direct Code */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="h-5 w-5 text-amber-500" />
            </div>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              required
              className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <FiEyeOff className="h-5 w-5 text-amber-500" />
              ) : (
                <FiEye className="h-5 w-5 text-amber-500" />
              )}
            </button>
          </div>

          {!isLogin && (
            /* Confirm Password Field - Direct Code */
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="h-5 w-5 text-amber-500" />
              </div>
              <input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                required
                className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 border border-amber-200 placeholder-amber-400 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <FiEyeOff className="h-5 w-5 text-amber-500" />
                ) : (
                  <FiEye className="h-5 w-5 text-amber-500" />
                )}
              </button>
            </div>
          )}

          {isLogin && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => setIsForgotPassword(true)}
                className="text-amber-600 hover:text-amber-500 text-sm"
              >
                Forgot your password?
              </button>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isLogin
                ? "Sign in"
                : "Create account"}
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={toggleMode}
              className="text-amber-600 hover:text-amber-500"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;