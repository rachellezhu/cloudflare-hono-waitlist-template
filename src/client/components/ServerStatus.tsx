import { useEffect, useState } from "react";

export const ServerStatus = () => {
  const [status, setStatus] = useState("");
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data));
  }, []);

  return (
    <div className="pt-18 pb-12">
      <h1 className="text-center text-lg">Server Status</h1>
      <p className="text-center text-green-500">{status}</p>
    </div>
  );
};
