import { motion } from "motion/react";
import { Users, TrendingUp, ShoppingBag, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Customer = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  totalOrders: number;
  totalSpent: number;
  lastPurchase: string;
  status: "active" | "inactive";
};

const customers: Customer[] = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex.j@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    totalOrders: 24,
    totalSpent: 3299.76,
    lastPurchase: "2 days ago",
    status: "active",
  },
  {
    id: "2",
    name: "Sarah Williams",
    email: "sarah.w@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    totalOrders: 18,
    totalSpent: 2149.82,
    lastPurchase: "5 days ago",
    status: "active",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "michael.b@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    totalOrders: 31,
    totalSpent: 4567.23,
    lastPurchase: "1 day ago",
    status: "active",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.d@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    totalOrders: 12,
    totalSpent: 1234.56,
    lastPurchase: "1 week ago",
    status: "active",
  },
  {
    id: "5",
    name: "David Miller",
    email: "david.m@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    totalOrders: 7,
    totalSpent: 789.12,
    lastPurchase: "2 months ago",
    status: "inactive",
  },
];

const customerGrowth = [
  { month: "Jan", customers: 120 },
  { month: "Feb", customers: 145 },
  { month: "Mar", customers: 178 },
  { month: "Apr", customers: 203 },
  { month: "May", customers: 234 },
  { month: "Jun", customers: 267 },
];

const customerStats = [
  {
    title: "Total Customers",
    value: "267",
    change: "+14.2%",
    icon: Users,
  },
  {
    title: "Active Customers",
    value: "189",
    change: "+8.1%",
    icon: TrendingUp,
  },
  {
    title: "Avg. Orders/Customer",
    value: "18.4",
    change: "+5.3%",
    icon: ShoppingBag,
  },
  {
    title: "Customer LTV",
    value: "$2,450",
    change: "+12.8%",
    icon: DollarSign,
  },
];

export function CustomersSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Customer Management</h1>
        <p className="text-muted-foreground">
          Manage and analyze your customer base
        </p>
      </div>

      {/* Customer Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {customerStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-border bg-card/50 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      {stat.title}
                    </span>
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="mb-1">{stat.value}</div>
                  <p className="text-xs text-green-500">{stat.change} from last month</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Customer Growth Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Customer Growth</CardTitle>
              <p className="text-sm text-muted-foreground">
                Monthly customer acquisition trend
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={customerGrowth}>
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
                  <Bar
                    dataKey="customers"
                    fill="#3b82f6"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Customers */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Top Customers</CardTitle>
              <p className="text-sm text-muted-foreground">
                Customers with highest lifetime value
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {customers
                .sort((a, b) => b.totalSpent - a.totalSpent)
                .slice(0, 5)
                .map((customer, index) => (
                  <motion.div
                    key={customer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                      {index + 1}
                    </div>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={customer.avatar} />
                      <AvatarFallback>
                        {customer.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {customer.totalOrders} orders
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">
                        ${customer.totalSpent.toFixed(2)}
                      </p>
                    </div>
                  </motion.div>
                ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* All Customers */}
      <Card className="border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>All Customers</CardTitle>
          <p className="text-sm text-muted-foreground">
            Complete customer list with purchase history
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {customers.map((customer, index) => (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <Avatar className="h-12 w-12">
                  <AvatarImage src={customer.avatar} />
                  <AvatarFallback>
                    {customer.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{customer.name}</p>
                    <Badge
                      variant="outline"
                      className={
                        customer.status === "active"
                          ? "bg-green-500/10 text-green-500 border-green-500/20"
                          : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                      }
                    >
                      {customer.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {customer.email}
                  </p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">
                    {customer.totalOrders} orders
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Last: {customer.lastPurchase}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">
                    ${customer.totalSpent.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">Total spent</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
