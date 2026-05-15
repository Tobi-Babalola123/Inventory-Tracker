import { ThemeProvider } from "./components/theme-provider";
import { DashboardLayout } from "./components/dashboard-layout";
import { DashboardOverview } from "./components/dashboard-overview";
import { InventorySection } from "./components/inventory-section";
import { SalesSection } from "./components/sales-section";
import { OrdersSection } from "./components/orders-section";
import { CustomersSection } from "./components/customers-section";
import { AnalyticsSection } from "./components/analytics-section";
import { PlaceholderSection } from "./components/placeholder-section";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <DashboardLayout>
        {({ activeTab }: { activeTab: string }) => (
          <>
            {activeTab === "Dashboard" && <DashboardOverview />}
            {activeTab === "Inventory" && <InventorySection />}
            {activeTab === "Sales" && <SalesSection />}
            {activeTab === "Orders" && <OrdersSection />}
            {activeTab === "Customers" && <CustomersSection />}
            {activeTab === "Analytics" && <AnalyticsSection />}
            {activeTab === "Reports" && (
              <PlaceholderSection
                title="Reports"
                description="Generate and export detailed business reports"
                icon="reports"
              />
            )}
            {activeTab === "Settings" && (
              <PlaceholderSection
                title="Settings"
                description="Manage your application settings and preferences"
                icon="settings"
              />
            )}
          </>
        )}
      </DashboardLayout>
    </ThemeProvider>
  );
}