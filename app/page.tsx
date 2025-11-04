"use client";

import { useEffect, useState } from "react";
import FormExample from "./components/form";

type responseType = {
  message: string;
  method: string;
};

export default function Home() {
  const [getFetchedData, setGetFetchedData] = useState<responseType | null>(
    null
  );
  const [postFetchedData, setPostGetFetchedData] =
    useState<responseType | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/contact");
        if (!res.ok) throw new Error("Network response error.");
        const data = await res.json();
        setGetFetchedData(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  const handlePost = async (name?: string, email?: string) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name ?? "", email: email ?? "" }),
      });
      if (!res.ok) throw new Error("Network response error");
      const data = await res.json();
      setPostGetFetchedData(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {getFetchedData?.message}
      <div>
        <button className="p-1 border mb-2" onClick={() => handlePost()}>
          post
        </button>
        <div>{postFetchedData?.message}</div>
      </div>
      <div>
        <FormExample onPost={handlePost} />
      </div>
    </div>
  );
}
