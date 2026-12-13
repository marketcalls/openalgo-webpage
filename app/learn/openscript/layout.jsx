import "../../python/python-portal.css";

import SyllabusRail from "./SyllabusRail";

export const metadata = {
  title: "OpenScript Programming - Learn with OpenAlgo",
  description:
    "A free, hands-on OpenScript programming course: the language, inputs, price, time and NSE session data, colours, plots, fills, drawings, tables, multi-timeframe reads, arrays and alerts, with every example compiled on openalgo-script 0.9.0.",
};

export default function OpenScriptCourseLayout({ children }) {
  return (
    <div className="mx-auto w-full max-w-[1500px] lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <SyllabusRail />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
