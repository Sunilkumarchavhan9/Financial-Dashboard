import { motion, useReducedMotion } from "framer-motion";
import type { TrendPoint } from "./types";
import { formatCurrency, monthLabel } from "./utils";

type TrendChartProps = {
  data: TrendPoint[];
  motionOffset?: number;
};

export function TrendChart({ data, motionOffset = 0 }: TrendChartProps) {
  const shouldReduceMotion = useReducedMotion();

  if (data.length === 0) {
    return (
      <div className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]">
        <h3 className="text-lg font-semibold text-[var(--text-strong)]">Balance Trend</h3>
        <p className="mt-4 text-sm text-[var(--text-muted)]">
          No data available to build a trend yet.
        </p>
      </div>
    );
  }

  const width = 700;
  const height = 260;
  const padding = 30;

  const min = Math.min(...data.map((point) => point.value));
  const max = Math.max(...data.map((point) => point.value));
  const range = max - min || 1;

  const points = data.map((point, index) => {
    const x =
      data.length === 1
        ? width / 2
        : padding + (index * (width - padding * 2)) / (data.length - 1);
    const y = height - padding - ((point.value - min) / range) * (height - padding * 2);
    return { ...point, x, y };
  });

  const linePath = points
    .map((point, index) => (index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`))
    .join(" ");

  const areaPath =
    `${linePath} L ${points[points.length - 1].x} ${height - padding} ` +
    `L ${points[0].x} ${height - padding} Z`;
  const chartLift = Math.max(-12, -motionOffset * 0.025);
  const pointDelayStart = shouldReduceMotion ? 0 : 0.32;

  return (
    <div
      className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-transform duration-200 will-change-transform"
      style={{ transform: `translateY(${chartLift}px)` }}
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-[var(--text-strong)]">Balance Trend</h3>
          <p className="text-sm text-[var(--text-muted)]">
            Running net balance across recent months
          </p>
        </div>
        <p className="font-mono text-sm text-[var(--text-muted)]">{data.length} months</p>
      </div>

      <motion.svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-52 w-full"
        role="img"
        aria-label="Monthly balance trend chart"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.45 }}
      >
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5f74ff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5f74ff" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <motion.line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="var(--line)"
          strokeWidth="1"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: shouldReduceMotion ? 0.01 : 0.45, ease: "easeOut" },
            },
          }}
        />
        <motion.path
          d={areaPath}
          fill="url(#trend-fill)"
          variants={{
            hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: shouldReduceMotion ? 0.01 : 0.75, ease: "easeOut" },
            },
          }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: shouldReduceMotion ? 0.01 : 1.1, ease: "easeOut" },
            },
          }}
        />
        {points.map((point, index) => (
          <motion.circle
            key={point.month}
            cx={point.x}
            cy={point.y}
            r={4}
            fill="var(--accent)"
            variants={{
              hidden: { scale: 0, opacity: 0 },
              visible: {
                scale: 1,
                opacity: 1,
                transition: {
                  duration: shouldReduceMotion ? 0.01 : 0.32,
                  delay: pointDelayStart + index * 0.08,
                  ease: "easeOut",
                },
              },
            }}
          />
        ))}
      </motion.svg>

      <motion.div
        className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.06,
              delayChildren: shouldReduceMotion ? 0 : 0.2,
            },
          },
        }}
      >
        {points.map((point) => (
          <motion.div
            key={point.month}
            className="rounded-none bg-[var(--surface-alt)] p-2"
            variants={{
              hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: shouldReduceMotion ? 0.01 : 0.34, ease: "easeOut" },
              },
            }}
          >
            <p className="text-xs font-medium text-[var(--text-muted)]">{monthLabel(point.month)}</p>
            <p className="mt-1 font-mono text-sm text-[var(--text-strong)]">
              {formatCurrency(point.value)}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

