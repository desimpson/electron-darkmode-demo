"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const Menu = ({ label, children }: { label: string; children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-1 text-sm hover:bg-zinc-200 rounded"
      >
        {label}
      </button>
      {open && (
        <div
          className="absolute left-0 top-full mt-0.5 min-w-[120px] rounded border border-zinc-200 bg-white py-1 shadow"
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export const Menubar = () => {
  return (
    <div className="flex gap-1 border-b border-zinc-200 bg-zinc-50 px-2 py-1">
      <Menu label="Edit">
        <Link
          href="/settings"
          className="block px-4 py-1.5 text-sm hover:bg-zinc-100"
        >
          Settings
        </Link>
      </Menu>
    </div>
  );
};
