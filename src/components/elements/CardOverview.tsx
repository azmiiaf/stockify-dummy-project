import type { ReactNode } from "react";

interface Props {
  text: string;
  total: number;
  icon?: ReactNode;
  badgeText?: string;
  badgeClassName?: string;
}

const CardOverview = ({
  text,
  total,
  badgeText,
  badgeClassName = "text-neutral-500",
}: Props) => {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-neutral-500">{text}</span>
        {badgeText && (
          <span className={`text-xs font-medium ${badgeClassName}`}>
            {badgeText}
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-neutral-900">
        {total.toLocaleString("en-US")}
      </p>
    </div>
  );
};

export default CardOverview;
