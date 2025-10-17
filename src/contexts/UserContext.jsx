'use client'

import React, { createContext, useState, useEffect } from "react";

// Create a context that holds the full user object including firstName/lastName
export const UserContext = createContext({
  user: null,
  setUser: () => {},
});

export function UserProvider({ children }) {
  // Initialize user state with expected fields
  const [user, setUser] = useState({
    id: null,
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "",
    avatar: "",
    role: "",
  });

  // On mount, load user from localStorage if present
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Only pick expected fields to avoid stale data
        setUser({
          id: parsed.id || parsed._id || null,
          firstName: parsed.firstName || "",
          lastName: parsed.lastName || "",
          email: parsed.email || "",
          contact: parsed.contact || "",
          gender: parsed.gender || "",
          avatar: parsed.avatar || "",
          role: parsed.role || "",
        });
      } catch (err) {
        console.error("Failed to parse user from storage", err);
      }
    }
  }, []);

  // Whenever user changes, persist to localStorage
  useEffect(() => {
    if (user && user.id) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          contact: user.contact,
          gender: user.gender,
          avatar: user.avatar,
          role: user.role,
        })
      );
    }
  }, [user]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
