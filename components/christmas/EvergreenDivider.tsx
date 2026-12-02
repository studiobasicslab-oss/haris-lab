import React from "react";

export default function EvergreenDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 my-8 sm:my-10">
      <div className="h-[1px] flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#B08938]/60" />
      <div className="flex items-center gap-2 text-[#234331]">
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#234331] fill-current opacity-85">
          <path d="M12 2C9.5 5 7.5 8 7.5 11.5C7.5 14 9.5 16 12 16C14.5 16 16.5 14 16.5 11.5C16.5 8 14.5 5 12 2ZM12 16V22" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <circle cx="10" cy="10" r="1.2" fill="#8B2635" />
          <circle cx="14" cy="12" r="1.2" fill="#8B2635" />
        </svg>
        {label ? (
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-medium">
            {label}
          </span>
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-[#B08938]" />
        )}
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#234331] fill-current opacity-85">
          <path d="M12 2C9.5 5 7.5 8 7.5 11.5C7.5 14 9.5 16 12 16C14.5 16 16.5 14 16.5 11.5C16.5 8 14.5 5 12 2ZM12 16V22" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <circle cx="10" cy="10" r="1.2" fill="#8B2635" />
          <circle cx="14" cy="12" r="1.2" fill="#8B2635" />
        </svg>
      </div>
      <div className="h-[1px] flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#B08938]/60" />
    </div>
  );
}
