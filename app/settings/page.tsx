"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { type Theme, isTheme } from "@/types/settings";

const SettingsPage = () => {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    if (typeof window === "undefined" || !window.api) return;
    window.api
      .loadSettings()
      .then((settings) => setTheme(settings.theme ?? "system"));
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    if (!isTheme(value)) {
      return;
    }
    setTheme(value);
    window.api?.saveSettings({ theme: value });
  };

  return (
    <div className="flex min-h-screen flex-col p-8">
      <Link href="/" className="mb-8 text-sm text-zinc-600">
        ← Back
      </Link>
      <h1 className="mb-6 text-lg font-medium">Settings</h1>
      <section>
        <h2 className="mb-2 text-sm font-medium">Appearance</h2>
        <select
          value={theme}
          onChange={handleChange}
          className="rounded border border-zinc-300 px-3 py-1.5 text-sm"
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </section>
    </div>
  );
};

export default SettingsPage;
