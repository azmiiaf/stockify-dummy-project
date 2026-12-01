import type { ReactNode } from "react";
import Header from "../Header";

interface Props {
  children: ReactNode;
  maxWidth?: "2xl" | "4xl" | "6xl";
}

const MAX_WIDTH_MAP = {
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "6xl": "max-w-6xl",
} as const;

const PageShell = ({ children, maxWidth = "6xl" }: Props) => {
  return (
    <main className="px-4 py-6 sm:px-8">
      <div className={`mx-auto ${MAX_WIDTH_MAP[maxWidth]}`}>
        <Header />
        {children}
      </div>
    </main>
  );
};

export default PageShell;
