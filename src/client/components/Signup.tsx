import { Mail } from "lucide-react";
import { useState, type SubmitEvent } from "react";

export const Signup = () => {
  const [email, setEmail] = useState<string>("");
  const ua = navigator.userAgent;
  let agent = "desktop";
  if (
    /Mobile|Android|iP(hone|od|ad)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)|tablet|playbook|silk|(android(?!.*mobi))/i.test(
      ua,
    )
  ) {
    agent = "mobile";
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = { email, device: agent };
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
    <div>
      <form className="join" onSubmit={(e) => handleSubmit(e)}>
        <div>
          <label className="input validator join-item">
            <Mail className="text-neutral-content" />
            <input
              type="email"
              placeholder="mail@site.com"
              name="email"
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
