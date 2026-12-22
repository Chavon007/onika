import React from "react";

interface CardProps {
  icon?: React.ReactNode;
  text?: string;
  desc: string;
  amount: number | string;
  background?: string;
  percent?: string;
}

function Card({ text, icon, desc, amount, background, percent }: CardProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex px-2 py-2 justify-between h-auto w-full items-center">
        <h4
          className="rounded-full flex items-center justify-center h-9 w-9 text-base"
          style={{ backgroundColor: background }}
        >
          {icon}
        </h4>
        <p className="font-heading text-[20px] font-semibold leading-none text-text">
          {percent}
        </p>
      </div>
      <h3 className="font-heading text-[24px] font-bold leading-none text-text">
        {typeof amount === "number" ? amount.toLocaleString() : amount}
      </h3>
      <div>
        <h4 className="font-heading text-base font-semibold text-muted/60">
          {text}
        </h4>
        <p className="font-sans text-[12px] font-light text-muted">{desc}</p>
      </div>
    </div>
  );
}

export default Card;
