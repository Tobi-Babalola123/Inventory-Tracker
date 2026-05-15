import { motion } from "motion/react";
import { Package, Truck, CheckCircle2, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

type Order = {
  id: string;
  orderId: string;
  customer: string;
  product: string;
  quantity: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  progress: number;
  trackingNumber?: string;
};

const orders: Order[] = [
  {
    id: "1",
    orderId: "#ORD-1234",
    customer: "Alex Johnson",
    product: "Premium Wireless Headphones",
    quantity: 2,
    total: 599.98,
    status: "delivered",
    progress: 100,
    trackingNumber: "TRK123456789",
  },
  {
    id: "2",
    orderId: "#ORD-1233",
    customer: "Sarah Williams",
    product: "Gaming Mechanical Keyboard",
    quantity: 1,
    total: 149.99,
    status: "shipped",
    progress: 75,
    trackingNumber: "TRK987654321",
  },
  {
    id: "3",
    orderId: "#ORD-1232",
    customer: "Michael Brown",
    product: "Ergonomic Office Chair",
    quantity: 1,
    total: 399.99,
    status: "processing",
    progress: 50,
  },
  {
    id: "4",
    orderId: "#ORD-1231",
    customer: "Emily Davis",
    product: "4K USB Webcam",
    quantity: 3,
    total: 269.97,
    status: "pending",
    progress: 25,
  },
];

const orderStats = [
  { label: "Pending", value: 12, color: "text-orange-500", icon: Clock },
  { label: "Processing", value: 8, color: "text-blue-500", icon: Package },
  { label: "Shipped", value: 15, color: "text-purple-500", icon: Truck },
  { label: "Delivered", value: 42, color: "text-green-500", icon: CheckCircle2 },
];

export function OrdersSection() {
  const getStatusConfig = (status: Order["status"]) => {
    const configs = {
      pending: {
        className: "bg-orange-500/10 text-orange-500 border-orange-500/20",
        label: "Pending",
      },
      processing: {
        className: "bg-blue-500/10 text-blue-500 border-blue-500/20",
        label: "Processing",
      },
      shipped: {
        className: "bg-purple-500/10 text-purple-500 border-purple-500/20",
        label: "Shipped",
      },
      delivered: {
        className: "bg-green-500/10 text-green-500 border-green-500/20",
        label: "Delivered",
      },
    };

    return configs[status];
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Orders Management</h1>
        <p className="text-muted-foreground">
          Track and manage customer orders
        </p>
      </div>

      {/* Order Stats */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {orderStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-border bg-card/50 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className={stat.color}>{stat.value}</div>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Active Orders */}
      <Card className="border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Active Orders</CardTitle>
          <p className="text-sm text-muted-foreground">
            Orders currently being processed
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-lg border border-border p-4 space-y-3 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{order.orderId}</h4>
                    <Badge
                      variant="outline"
                      className={getStatusConfig(order.status).className}
                    >
                      {getStatusConfig(order.status).label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.customer}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${order.total.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">
                    {order.quantity} {order.quantity === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm mb-1">{order.product}</p>
                {order.trackingNumber && (
                  <p className="text-xs text-muted-foreground">
                    Tracking: {order.trackingNumber}
                  </p>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Order Progress</span>
                  <span className="font-medium">{order.progress}%</span>
                </div>
                <Progress value={order.progress} className="h-2" />
              </div>

              {/* Order Stages */}
              <div className="flex items-center justify-between pt-2">
                {["pending", "processing", "shipped", "delivered"].map(
                  (stage, i) => {
                    const stages = {
                      pending: { icon: Clock, label: "Pending" },
                      processing: { icon: Package, label: "Processing" },
                      shipped: { icon: Truck, label: "Shipped" },
                      delivered: { icon: CheckCircle2, label: "Delivered" },
                    };
                    const stageConfig = stages[stage as keyof typeof stages];
                    const Icon = stageConfig.icon;
                    const isActive =
                      ["pending", "processing", "shipped", "delivered"].indexOf(
                        order.status
                      ) >= i;

                    return (
                      <div
                        key={stage}
                        className="flex flex-col items-center gap-1"
                      >
                        <div
                          className={`p-1.5 rounded-full ${
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                        </div>
                        <span
                          className={`text-xs hidden sm:block ${
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {stageConfig.label}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
