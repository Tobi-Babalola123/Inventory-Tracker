import { motion } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  ShoppingCart,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 45000, profit: 12000, expenses: 33000 },
  { month: "Feb", revenue: 52000, profit: 15000, expenses: 37000 },
  { month: "Mar", revenue: 48000, profit: 13500, expenses: 34500 },
  { month: "Apr", revenue: 61000, profit: 18000, expenses: 43000 },
  { month: "May", revenue: 55000, profit: 16500, expenses: 38500 },
  { month: "Jun", revenue: 67000, profit: 21000, expenses: 46000 },
];

const categoryPerformance = [
  { category: "Electronics", sales: 45000, growth: 12.5 },
  { category: "Furniture", sales: 32000, growth: 8.3 },
  { category: "Accessories", sales: 28000, growth: 15.7 },
  { category: "Clothing", sales: 19000, growth: -3.2 },
  { category: "Books", sales: 12000, growth: 5.1 },
];

const inventoryTurnover = [
  { month: "Jan", turnover: 4.2 },
  { month: "Feb", turnover: 4.5 },
  { month: "Mar", turnover: 4.1 },
  { month: "Apr", turnover: 4.8 },
  { month: "May", turnover: 5.1 },
  { month: "Jun", turnover: 5.3 },
];

const kpiData = [
  {
    title: "Revenue Growth",
    value: "+22.5%",
    description: "Year over year",
    trend: "up",
    icon: TrendingUp,
  },
  {
    title: "Profit Margin",
    value: "31.3%",
    description: "Average margin",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Inventory Turnover",
    value: "5.3x",
    description: "This month",
    trend: "up",
    icon: Package,
  },
  {
    title: "Conversion Rate",
    value: "3.8%",
    description: "Last 30 days",
    trend: "down",
    icon: ShoppingCart,
  },
];

export function AnalyticsSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Business Analytics</h1>
        <p className="text-muted-foreground">
          Deep insights into your business performance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden border-border bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2.5 rounded-xl ${
                        kpi.trend === "up"
                          ? "bg-green-500/10"
                          : "bg-red-500/10"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          kpi.trend === "up" ? "text-green-500" : "text-red-500"
                        }`}
                      />
                    </div>
                    {kpi.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <div className="mb-1">{kpi.value}</div>
                  <p className="text-sm text-muted-foreground">{kpi.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {kpi.description}
                  </p>
                </CardContent>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue, Profit & Expenses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Revenue & Profitability</CardTitle>
            <p className="text-sm text-muted-foreground">
              Monthly revenue, profit, and expenses breakdown
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="#ef4444"
                  fillOpacity={1}
                  fill="url(#colorExpenses)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Category Performance & Inventory Turnover */}
      <div className="grid gap-4 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Category Performance</CardTitle>
              <p className="text-sm text-muted-foreground">
                Sales performance by product category
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryPerformance.map((category, index) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {category.category}
                        </span>
                        <Badge
                          variant="outline"
                          className={`gap-1 ${
                            category.growth > 0
                              ? "bg-green-500/10 text-green-500 border-green-500/20"
                              : "bg-red-500/10 text-red-500 border-red-500/20"
                          }`}
                        >
                          {category.growth > 0 ? (
                            <ArrowUpRight className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          {Math.abs(category.growth)}%
                        </Badge>
                      </div>
                      <span className="text-sm font-semibold">
                        ${category.sales.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                        style={{
                          width: `${(category.sales / 45000) * 100}%`,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Inventory Turnover</CardTitle>
              <p className="text-sm text-muted-foreground">
                Monthly inventory turnover ratio
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={inventoryTurnover}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="turnover"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    dot={{ fill: "#8b5cf6", r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
