import { useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  Download,
  Plus,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  price: number;
  status: "in-stock" | "low-stock" | "out-of-stock";
  image: string;
};

const products: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    sku: "WH-1000",
    category: "Electronics",
    stock: 145,
    price: 299.99,
    status: "in-stock",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop",
  },
  {
    id: "2",
    name: "Gaming Mechanical Keyboard",
    sku: "KB-2000",
    category: "Electronics",
    stock: 12,
    price: 149.99,
    status: "low-stock",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&h=100&fit=crop",
  },
  {
    id: "3",
    name: "Ergonomic Office Chair",
    sku: "CH-3000",
    category: "Furniture",
    stock: 0,
    price: 399.99,
    status: "out-of-stock",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=100&h=100&fit=crop",
  },
  {
    id: "4",
    name: "4K USB Webcam",
    sku: "WC-4000",
    category: "Electronics",
    stock: 67,
    price: 89.99,
    status: "in-stock",
    image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=100&h=100&fit=crop",
  },
  {
    id: "5",
    name: "Wireless Gaming Mouse",
    sku: "MS-5000",
    category: "Electronics",
    stock: 8,
    price: 79.99,
    status: "low-stock",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop",
  },
  {
    id: "6",
    name: "Standing Desk Converter",
    sku: "DK-6000",
    category: "Furniture",
    stock: 34,
    price: 249.99,
    status: "in-stock",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=100&h=100&fit=crop",
  },
  {
    id: "7",
    name: "LED Monitor 27 inch",
    sku: "MN-7000",
    category: "Electronics",
    stock: 23,
    price: 329.99,
    status: "in-stock",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&h=100&fit=crop",
  },
  {
    id: "8",
    name: "USB-C Docking Station",
    sku: "DS-8000",
    category: "Electronics",
    stock: 5,
    price: 159.99,
    status: "low-stock",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=100&h=100&fit=crop",
  },
];

export function InventorySection() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: Product["status"]) => {
    const variants = {
      "in-stock": "bg-green-500/10 text-green-500 border-green-500/20",
      "low-stock": "bg-orange-500/10 text-orange-500 border-orange-500/20",
      "out-of-stock": "bg-red-500/10 text-red-500 border-red-500/20",
    };

    const labels = {
      "in-stock": "In Stock",
      "low-stock": "Low Stock",
      "out-of-stock": "Out of Stock",
    };

    return (
      <Badge variant="outline" className={variants[status]}>
        {labels[status]}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Inventory Management</h1>
        <p className="text-muted-foreground">
          Manage your products and track stock levels
        </p>
      </div>

      <Card className="border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle>Products</CardTitle>
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1 md:flex-initial md:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Product
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border hover:bg-accent/50 transition-colors"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg overflow-hidden bg-muted">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {product.sku}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          product.stock <= 10 ? "text-orange-500 font-semibold" : ""
                        }
                      >
                        {product.stock} units
                      </span>
                    </TableCell>
                    <TableCell className="font-medium">
                      ${product.price.toFixed(2)}
                    </TableCell>
                    <TableCell>{getStatusBadge(product.status)}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No products found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
