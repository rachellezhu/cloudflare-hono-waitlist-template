import { useEffect, useState } from "react";

export const ServerStatus = () => {
  const [status, setStatus] = useState("");
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data));
  }, []);

  const ua = navigator.userAgent;
  let agent = "desktop";
  if (/tablet|ipad|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    agent = "tablet";
  }
  if (
    /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/i.test(
      ua,
    )
  ) {
    agent = "mobile";
  }

  console.log(ua);
  console.log(agent);

  return (
    <div className="pt-18 pb-12">
      <h1 className="text-center text-lg">Server Status</h1>
      <p className="text-center text-green-500">{status}</p>
      <p className="text-center text-green-500">
        You are accessing this on {agent}
      </p>
    </div>
  );
};
