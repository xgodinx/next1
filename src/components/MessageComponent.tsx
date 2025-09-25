import React, { use } from "react";

function fetchMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hi! Im resolved!!!");
    }, 2000);
  });
}

export default function MessageComponent() {
  const message: any = use(fetchMessage());

  return (
    <div style={{ color: "red" }}>
      <h2>Message:</h2>
      <p>{message}</p>
    </div>
  );
}
