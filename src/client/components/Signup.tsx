import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Signup = () => {
  const [email, setEmail] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = { email, device: "mobile" };
    const res = await fetch("/api/subscriber", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();

    setEmail("");

    if (data.data) {
      return alert(`${email} successfully registered`);
    }

    return alert(`Error: ${data.error!}. Try another email`);
  };

  return (
    <div className="join">
      <form className="flex" onSubmit={(e) => handleSubmit(e)}>
        <div>
          <label className="input validator join-item">
            <Mail className="text-neutral-content" />
            <input
              type="email"
              placeholder="mail@site.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <div className="validator-hint hidden">Enter valid email address</div>
        </div>
        <button type="submit" className="btn btn-neutral join-item">
          Join
        </button>
      </form>
    </div>
  );
};
