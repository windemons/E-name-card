import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock, faEye, faEyeSlash, faCheckCircle, faExclamationCircle, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

// Logo from public folder
const logoImage = '/Logo.png';

const ResetPassword = ({ token, onBackToHome }) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // 'success' or 'error'
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    
    if (!newPassword) {
      errs.newPassword = "Please enter new password";
    } else if (newPassword.length < 6) {
      errs.newPassword = "Password must be at least 6 characters";
    }
    
    if (!confirmPassword) {
      errs.confirmPassword = "Please confirm your password";
    } else if (newPassword !== confirmPassword) {
      errs.confirmPassword = "Passwords do not match";
    }
    
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/auth/reset-password", {
        token,
        newPassword,
      });
      setMessage(res.data.message);
      setMessageType("success");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Server error occurred");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#00343d' }}>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        .animate-fade-in {
          animation: fadeInUp 0.6s ease-out;
        }
        .input-focus:focus {
          outline: none;
          border-color: #ffcb66;
          box-shadow: 0 0 0 3px rgba(255, 203, 102, 0.1);
        }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255, 203, 102, 0.3), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
        .password-strength {
          height: 4px;
          border-radius: 2px;
          transition: all 0.3s ease;
        }
      `}</style>

      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-yellow-400 opacity-5 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-yellow-400 opacity-5 blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative animate-fade-in">
        {/* Back to Home Button */}
        <button
          onClick={onBackToHome}
          className="mb-6 flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors group"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </button>

        {/* Main Card */}
        <div 
          className="rounded-3xl shadow-2xl overflow-hidden"
          style={{ backgroundColor: '#003540', border: '1px solid rgba(255, 203, 102, 0.1)' }}
        >
          {/* Header with Logo */}
          <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #00343d 0%, #004d5c 100%)' }}>
            <div className="absolute inset-0 shimmer"></div>
            <div className="relative px-8 py-8 text-center">
              <div className="flex items-center justify-center mb-4">
                <h2 className="text-3xl font-bold text-white leading-none">Cosma</h2>
                <img 
                  src={logoImage}
                  alt="Cosma Logo" 
                  className="object-contain"
                  style={{ 
                    width: '80px',
                    height: '80px',
                    transform: 'rotate(-20deg)',
                    marginLeft: '-20px',
                    marginTop: '2px'
                  }}
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Reset Your Password</h3>
              <p className="text-gray-300 text-sm">Create a new secure password for your account</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Success/Error Message */}
            {message && (
              <div 
                className={`mb-6 p-4 rounded-xl flex items-start gap-3 ${
                  messageType === 'success' 
                    ? 'bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30' 
                    : 'bg-red-500 bg-opacity-10 border border-red-500 border-opacity-30'
                }`}
              >
                <FontAwesomeIcon 
                  icon={messageType === 'success' ? faCheckCircle : faExclamationCircle} 
                  className={`text-xl mt-0.5 ${messageType === 'success' ? 'text-green-400' : 'text-red-400'}`}
                />
                <div className="flex-1">
                  <p className={`font-medium ${messageType === 'success' ? 'text-green-300' : 'text-red-300'}`}>
                    {message}
                  </p>
                </div>
              </div>
            )}

            {!message.includes("successfully") && !message.includes("thành công") ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* New Password Field */}
                <div>
                  <label className="block text-white font-medium mb-2 text-sm">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <FontAwesomeIcon icon={faLock} />
                    </div>
                    <input
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-4 rounded-xl border-2 transition-all input-focus text-white"
                      style={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        borderColor: errors.newPassword ? '#ef4444' : 'rgba(255, 203, 102, 0.2)'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      <FontAwesomeIcon icon={showNewPassword ? faEyeSlash : faEye} />
                    </button>
                  </div>
                  {errors.newPassword && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-2">
                      <FontAwesomeIcon icon={faExclamationCircle} className="text-xs" />
                      {errors.newPassword}
                    </p>
                  )}
                  {/* Password Strength Indicator */}
                  {newPassword && !errors.newPassword && (
                    <div className="mt-2">
                      <div className="password-strength" style={{ 
                        backgroundColor: newPassword.length < 6 ? '#ef4444' : newPassword.length < 10 ? '#f59e0b' : '#10b981',
                        width: `${Math.min((newPassword.length / 12) * 100, 100)}%`
                      }}></div>
                      <p className="text-xs text-gray-400 mt-1">
                        Password strength: {newPassword.length < 6 ? 'Weak' : newPassword.length < 10 ? 'Medium' : 'Strong'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label className="block text-white font-medium mb-2 text-sm">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <FontAwesomeIcon icon={faLock} />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-4 rounded-xl border-2 transition-all input-focus text-white"
                      style={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        borderColor: errors.confirmPassword ? '#ef4444' : 'rgba(255, 203, 102, 0.2)'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-2">
                      <FontAwesomeIcon icon={faExclamationCircle} className="text-xs" />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
                  style={{ backgroundColor: '#ffcb66', color: '#000000' }}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    'Reset Password'
                  )}
                </button>

                {/* Security Note */}
                <div className="mt-6 p-4 rounded-xl bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30">
                  <p className="text-blue-300 text-sm text-center">
                    🔒 Your password should be at least 6 characters long and include a mix of letters and numbers
                  </p>
                </div>
              </form>
            ) : (
              <div className="text-center py-4">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)' }}>
                  <FontAwesomeIcon icon={faCheckCircle} className="text-4xl text-green-400" />
                </div>
                <button
                  onClick={onBackToHome}
                  className="px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-xl"
                  style={{ backgroundColor: '#ffcb66', color: '#000000' }}
                >
                  Go to Sign In
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Need help? <a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;