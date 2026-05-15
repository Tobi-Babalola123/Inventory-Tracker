import { motion } from "motion/react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type Transaction = {
  id: string;
  orderId: string;
  customer: string;
  customerAvatar: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  date: string;
  product: string;
};

const transactions: Transaction[] = [
  {
    id: "1",
    orderId: "#ORD-1234",
    customer: "Alex Johnson",
    customerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    amount: 299.99,
    status: "completed",
    date: "2026-05-15 10:30 AM",
    product: "Premium Wireless Headphones",
  },
  {
    id: "2",
    orderId: "#ORD-1233",
    customer: "Sarah Williams",
    customerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    amount: 149.99,
    status: "completed",
    date: "2026-05-15 09:15 AM",
    product: "Gaming Mechanical Keyboard",
  },
  {
    id: "3",
    orderId: "#ORD-1232",
    customer: "Michael Brown",
    customerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    amount: 399.99,
    status: "pending",
    date: "2026-05-15 08:45 AM",
    product: "Ergonomic Office Chair",
  },
  {
    id: "4",
    orderId: "#ORD-1231",
    customer: "Emily Davis",
    customerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    amount: 89.99,
    status: "completed",
    date: "2026-05-14 04:20 PM",
    product: "4K USB Webcam",
  },
  {
    id: "5",
    orderId: "#ORD-1230",
    customer: "David Miller",
    customerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    amount: 79.99,
    status: "failed",
    date: "2026-05-14 02:10 PM",
    product: "Wireless Gaming Mouse",
  },
  {
    id: "6",
    orderId: "#ORD-1229",
    customer: "Jessica Garcia",
    customerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    amount: 249.99,
    status: "completed",
    date: "2026-05-14 11:30 AM",
    product: "Standing Desk Converter",
  },
];

const salesStats = [
  {
    title: "Total Sales Today",
    value: "$2,459.94",
    change: "+15.3%",
    icon: DollarSign,
  },
  {
    title: "Transactions",
    value: "18",
    change: "+8.1%",
    icon: TrendingUp,
  },
  {
    title: "Avg. Order Value",
    value: "$136.66",
    change: "+4.2%",
    icon: DollarSign,
  },
];

export function SalesSection() {
  const getStatusBadge = (status: Transaction["status"]) => {
    const variants = {
      completed: {
        className: "bg-green-500/10 text-green-500 border-green-500/20",
        icon: CheckCircle2,
        label: "Completed",
      },
      pending: {
        className: "bg-orange-500/10 text-orange-500 border-orange-500/20",
        icon: Clock,
        label: "Pending",
      },
      failed: {
        className: "bg-red-500/10 text-red-500 border-red-500/20",
        icon: XCircle,
        label: "Failed",
      },
    };

    const config = variants[status];
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`gap-1 ${config.className}`}>
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Sales Transactions</h1>
        <p className="text-muted-foreground">
          Track and manage all your sales transactions
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {salesStats.map((stat, index) => {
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
                  <p className="text-xs text-green-500">{stat.change} from yesterday</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Transactions Table */}
      <Card className="border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Latest payment transactions and their status
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction, index) => (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border hover:bg-accent/50 transition-colors"
                  >
                    <TableCell className="font-medium">
                      {transaction.orderId}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={transaction.customerAvatar} />
                          <AvatarFallback>
                            {transaction.customer.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <span>{transaction.customer}</span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {transaction.product}
                    </TableCell>
                    <TableCell className="font-semibold">
                      ${transaction.amount.toFixed(2)}
                    </TableCell>
                    <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {transaction.date}
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Timeline */}
      <Card className="border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Transaction Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.slice(0, 4).map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  {transaction.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  ) : transaction.status === "pending" ? (
                    <Clock className="h-5 w-5 text-orange-500" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {transaction.customer} purchased {transaction.product}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {transaction.date}
                  </p>
                </div>
                <span className="text-sm font-semibold">
                  ${transaction.amount.toFixed(2)}
                </span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
