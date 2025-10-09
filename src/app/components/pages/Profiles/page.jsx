'use client'
import { useContext, useState } from "react";
import { UserContext } from "@/contexts/UserContext";

export default function ProfileForm() {
  const { user, setUser } = useContext(UserContext);
  const [form, setForm] = useState({
    name: user?.name || "",
    contact: user?.contact || "",
  });
  const [status, setStatus] = useState("");
 // const { user } = useContext(UserContext);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const res = await fetch("/api/profile/update", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      setStatus("Profile updated!");
      setUser(data.user); // Updates context so all components see the change
    } else {
      setStatus(data.error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="contact"
        value={form.contact}
        onChange={handleChange}
        placeholder="Contact"
        required
      />
      <button type="submit">Update Profile</button>
      <div>{status}</div>
    </form>
  );
}
