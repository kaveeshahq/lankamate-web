"use client";

import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";
import { Wallet, TrendingDown, TrendingUp } from "lucide-react";
import type { BudgetSummary } from "../types/budget.types";

const COLORS = [
  "#0F766E",
  "#D97706",
  "#16A34A",
  "#0891B2",
  "#9333EA",
  "#DC2626",
  "#CA8A04",
  "#64748B",
  "#DB2777",
  "#4F46E5",
];

function money(n: number, currency: string) {
  return `${currency} ${n.toLocaleString()}`;
}

export function BudgetDashboard({ budget }: { budget: BudgetSummary }) {
  const spentPct =
    budget.totalBudget && budget.totalBudget > 0
      ? Math.min(100, Math.round((budget.estimatedTotal / budget.totalBudget) * 100))
      : null;

  const overBudget = budget.remaining != null && budget.remaining < 0;

  const pieData = budget.byCategory.filter((c) => c.amount > 0);
  const barData = budget.byDay.map((d) => ({
    name: `Day ${d.dayNumber}`,
    amount: d.amount,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Estimated cost"
          value={money(budget.estimatedTotal, budget.currency)}
          sub={`${budget.activityCount} activities`}
          icon={<Wallet className="size-5" />}
          tone="primary"
        />
        <StatCard
          label="Your budget"
          value={
            budget.totalBudget != null
              ? money(budget.totalBudget, budget.currency)
              : "Not set"
          }
          sub={spentPct != null ? `${spentPct}% planned` : "Set a budget to track"}
          icon={<TrendingUp className="size-5" />}
          tone="secondary"
        />
        <StatCard
          label={overBudget ? "Over budget" : "Remaining"}
          value={
            budget.remaining != null
              ? money(Math.abs(budget.remaining), budget.currency)
              : "—"
          }
          sub={overBudget ? "Consider trimming" : "You're on track"}
          icon={<TrendingDown className="size-5" />}
          tone={overBudget ? "danger" : "accent"}
        />
      </div>

      {spentPct != null && (
        <div className="bg-card rounded-2xl border p-6">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium">Budget used</span>
            <span className="text-muted-foreground">
              {money(budget.estimatedTotal, budget.currency)} /{" "}
              {money(budget.totalBudget!, budget.currency)}
            </span>
          </div>
          <div className="bg-muted h-3 overflow-hidden rounded-full">
            <motion.div
              className={overBudget ? "bg-red-500 h-full" : "bg-primary h-full"}
              initial={{ width: 0 }}
              animate={{ width: `${spentPct}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-card rounded-2xl border p-6">
          <h3 className="mb-4 font-semibold">Spending by category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="amount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
<Tooltip formatter={(v) => money(Number(v), budget.currency)} />              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {pieData.map((c, i) => (
              <div key={c.category} className="flex items-center gap-2 text-sm">
                <span
                  className="size-3 rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="capitalize">{c.category.toLowerCase()}</span>
                <span className="text-muted-foreground ml-auto">
                  {money(c.amount, budget.currency)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl border p-6">
          <h3 className="mb-4 font-semibold">Spending by day</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis
                  dataKey="name"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
           <Tooltip
  formatter={(v) => money(Number(v), budget.currency)}
  cursor={{ fill: "rgba(15,118,110,0.05)" }}
/>
                <Bar dataKey="amount" fill="#0F766E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  icon,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  tone: "primary" | "secondary" | "accent" | "danger";
}) {
  const tones: { [key: string]: string } = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/10 text-accent",
    danger: "bg-red-500/10 text-red-500",
  };
  return (
    <div className="bg-card rounded-2xl border p-5">
      <span
        className={`flex size-10 items-center justify-center rounded-xl ${tones[tone]}`}
      >
        {icon}
      </span>
      <p className="text-muted-foreground mt-4 text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-muted-foreground mt-1 text-xs">{sub}</p>
    </div>
  );
}