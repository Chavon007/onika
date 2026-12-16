"use client";

import { IoCheckmarkCircle, IoEllipseOutline } from "react-icons/io5";
import { passwordRules } from "@/schema/passwordRules";

function PasswordChecklist({ password = "" }: { password?: string }) {
  const passed = passwordRules.filter((r) => r.test(password)).length;

  return (
    <div className="mt-2 rounded-xl border border-border bg-background p-3">
      {/* strength bar */}
      <div className="mb-3 flex gap-1">
        {passwordRules.map((r, i) => (
          <div
            key={r.id}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < passed
                ? passed === passwordRules.length
                  ? "bg-green-500"
                  : "bg-primary"
                : "bg-border"
            }`}
          />
        ))}
      </div>

      <ul className="flex flex-col gap-1.5">
        {passwordRules.map((rule) => {
          const ok = rule.test(password);
          return (
            <li
              key={rule.id}
              className={`flex items-center gap-2 font-sans text-xs transition-colors duration-200 ${
                ok ? "text-green-500" : "text-muted"
              }`}
            >
              {ok ? (
                <IoCheckmarkCircle className="text-base" />
              ) : (
                <IoEllipseOutline className="text-base" />
              )}
              {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default PasswordChecklist;