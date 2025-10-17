'use client'
import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { UserContext } from "@/contexts/UserContext";

export default function AccountActions() {
  const { setUser } = useContext(UserContext);
  const router = useRouter();
  const [status, setStatus] = useState("");

  const getToken = () => (typeof window !== "undefined" ? localStorage.getItem("token") : null);

  const handleDeactivate = async () => {
    const token = getToken();
    if (!token) {
      setStatus("Please login first");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/user/profile/deactivate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Account deactivated successfully.");
        setUser(null);
        localStorage.removeItem("token");
        setTimeout(() => router.push('/'), 2000);
      } else {
        setStatus(data.error || "Failed to deactivate account.");
      }
    } catch (err) {
      setStatus("Error occurred during deactivation.");
    }
  };

  const handleDelete = async () => {
    const token = getToken();
    if (!token) {
      setStatus("Please login first");
      return;
    }
    if (!window.confirm("Are you sure you want to permanently delete your account? This cannot be undone.")) {
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/user/profile/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Account deleted successfully.");
        setUser(null);
        localStorage.removeItem("token");
        setTimeout(() => router.push('/'), 2000);
      } else {
        setStatus(data.error || "Failed to delete account.");
      }
    } catch (err) {
      setStatus("Error occurred during deletion.");
    }
  };

  return (
    <div className="p-6 border-t border-gray-200 flex space-x-4">
      <button 
        className="text-blue-600 text-sm hover:underline"
        onClick={handleDeactivate}
      >
        Deactivate Account
      </button>
      <button
        className="text-red-600 text-sm hover:underline"
        onClick={handleDelete}
      >
        Delete Account
      </button>
      {status && (
        <div className="ml-4 text-sm">{status}</div>
      )}
    </div>
  );
}
