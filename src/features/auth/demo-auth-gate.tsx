"use client";

import { useState, type ReactNode } from "react";

export function DemoAuthGate({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);

  if (authenticated) {
    return <>{children}</>;
  }

  return (
    <main className="login-screen">
      <form
        className="login-panel"
        onSubmit={(event) => {
          event.preventDefault();
          setAuthenticated(true);
        }}
      >
        <div>
          <h1>Trading Terminal</h1>
          <p>Demo authentication for the portfolio workspace.</p>
        </div>
        <label className="field">
          <span className="label">Email</span>
          <input aria-label="Email" defaultValue="murad@example.com" type="email" />
        </label>
        <label className="field">
          <span className="label">Password</span>
          <input aria-label="Password" defaultValue="demo1234" type="password" />
        </label>
        <button className="primary-action">Open terminal</button>
      </form>
    </main>
  );
}

