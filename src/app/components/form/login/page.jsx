'use client';

import { useContext, useState, useEffect } from "react";
import OTPInput from "../../Otp/page"; // Your OTP input component
import { UserContext } from "@/contexts/UserContext";


function RegistrationForm({ contact, onRegister, onCancel }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !policyAccepted
    ) {
      setError('Please fill all fields and accept the privacy policy.');
      return;
    }
    setError('');
    const result = await onRegister({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      contact,
    });
    if (result && !result.success) {
      setError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-semibold mb-2">Complete your registration</h3>

      <input
        type="tel"
        value={contact}
        disabled
        className="w-full px-4 py-2 border rounded-md border-gray-300 bg-gray-100"
      />

      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="w-full px-4 py-2 border rounded-md border-gray-300"
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="w-full px-4 py-2 border rounded-md border-gray-300"
        />
      </div>

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border rounded-md border-gray-300"
      />

      <label className="flex items-center text-xs">
        <input
          type="checkbox"
          checked={policyAccepted}
          onChange={() => setPolicyAccepted((val) => !val)}
        />
        <span className="ml-2">
          I accept the{' '}
          <a href="/privacy-policy" className="underline text-blue-700">
            Privacy Policy
          </a>
        </span>
      </label>

      {error && <div className="text-red-600 text-xs mb-2">{error}</div>}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded bg-gray-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 rounded bg-blue-700 text-white"
        >
          Register & Continue
        </button>
      </div>
    </form>
  );
}


// --- Login/OTP Logic ---
function Login({ onClose }) {
  const { setUser } = useContext(UserContext);
  const [contact, setContact] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [receivedOtpCode, setReceivedOtpCode] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showRegistration, setShowRegistration] = useState(false);

  useEffect(() => {
    if (!isTimerActive || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    if (timeLeft === 1) setIsTimerActive(false);
    return () => clearInterval(timer);
  }, [isTimerActive, timeLeft]);

  const startTimer = () => {
    setTimeLeft(60);
    setIsTimerActive(true);
  };

  const handleSendOtp = async () => {
    if (!contact.trim()) {
      setLoginError("Please enter your phone number");
      return;
    }
    setLoginError("");
    try {
      const res = await fetch("http://localhost:5000/api/otp/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        setReceivedOtpCode(data.otp); // REMOVE in PRODUCTION!
        setOtp("");
        startTimer();
      } else {
        setLoginError(data.error || "Failed to send OTP");
      }
    } catch {
      setLoginError("Network error. Please try again.");
    }
  };

  const handleResend = async () => {
    await handleSendOtp();
  };

  const handleOtpChange = (newOtp) => {
    setOtp(newOtp);
    setLoginError("");
  };

 const handleVerify = async () => {
  if (otp.length < 4) {
    setLoginError("Please enter the full OTP");
    return;
  }
  try {
    const res = await fetch("http://localhost:5000/api/otp/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contact, otp }),
    });
    const data = await res.json();

    if (res.ok && data.success) {
      setLoginError("");
      localStorage.setItem("token", data.token);

      // Use user directly from backend
      if (data.isFirstLogin || !data.user.firstName || !data.user.lastName) {
        setShowRegistration(true);
      } else {
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
        setOtp("");
        setOtpSent(false);
        setShowRegistration(false);
        onClose();
      }
    } else {
      setLoginError(data.error || "Incorrect OTP. Try again.");
    }
  } catch {
    setLoginError("Network error. Please try again.");
  }
};

  const handleRegister = async ({ firstName, lastName, email, contact }) => {
  try {
    const res = await fetch("http://localhost:5000/api/user/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, contact }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setUser({
        id: data.user.id,
        firstName: data.user.firstName,
        lastName: data.user.lastName,
        contact: data.user.contact,
        email: data.user.email,
      });
      localStorage.setItem('user', JSON.stringify(data.user));
      onClose();
      return { success: true };
    } else {
      return { success: false, error: data.error || "Registration failed." };
    }
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
};


  if (showRegistration) {
    return (
      <RegistrationForm
        contact={contact}
        onRegister={handleRegister}
        onCancel={() => setShowRegistration(false)}
      />
    );
  }

  // --- LOGIN/OTP UI ---
  return (
    <div className="max-w-sm mx-auto p-6 border border-gray-200 rounded shadow mt-12">
      <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>
      <label htmlFor="contact" className="block text-sm font-medium mb-1">
        Phone Number
      </label>
      <input
        id="contact"
        type="tel"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="Enter your phone number"
        disabled={otpSent}
        className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
      />

      {!otpSent ? (
        <button
          onClick={handleSendOtp}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Send OTP
        </button>
      ) : (
        <>
          <div className="mb-4">
            <OTPInput
              otpLength={4}
              value={otp}
              onChange={handleOtpChange}
              onResend={handleResend}
              timeLeft={timeLeft}
              isTimerActive={isTimerActive}
              error={loginError}
            />
          </div>
          <button
            onClick={handleVerify}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors"
          >
            Verify & Login
          </button>
          {receivedOtpCode && (
            <p className="mt-2 text-sm text-orange-600">
              [Dev Hint] OTP: {receivedOtpCode}
            </p>
          )}
        </>
      )}

      {loginError && (
        <p className="mt-4 text-sm text-red-600 text-center">{loginError}</p>
      )}
    </div>
  );
}

// --- Login Modal Wrapper ---
export default function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl hover:text-gray-600"
        >
          &times;
        </button>
        <Login onClose={onClose} />
      </div>
    </div>
  );
}
