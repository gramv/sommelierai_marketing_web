import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  UtensilsCrossed,
  Users,
  QrCode,
  ChefHat,
  Phone,
  Clock,
  CheckCircle2,
  Loader2,
  ArrowRight,
  MessageCircle,
  X,
} from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Demo Restaurant Configuration
const DEMO_RESTAURANT = {
  id: "f1f66d1d-c439-45d2-b940-401a7b861550",
  name: "Test Italian Restaurant",
  orderUrl: "https://ordermanagement-3c6ea581a513.herokuapp.com/order?store=f1f66d1d-c439-45d2-b940-401a7b861550&lang=en&embed=true",
};

// Table configuration
const TABLES = [
  { id: 1, seats: 2, status: "available" },
  { id: 2, seats: 4, status: "available" },
  { id: 3, seats: 4, status: "available" },
  { id: 4, seats: 6, status: "available" },
  { id: 5, seats: 2, status: "available" },
  { id: 6, seats: 4, status: "available" },
  { id: 7, seats: 4, status: "available" },
  { id: 8, seats: 8, status: "available" },
];

// Mock order for KDS demo
interface KDSOrder {
  id: string;
  tableNumber: number;
  items: { name: string; quantity: number; notes?: string }[];
  status: "new" | "preparing" | "ready";
  createdAt: Date;
}

type MobileTab = "tables" | "order" | "kitchen";

// Mobile Tab Navigation
function MobileTabNav({
  activeTab,
  onTabChange,
  orderCount,
}: {
  activeTab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
  orderCount: number;
}) {
  const tabs = [
    { id: "tables" as MobileTab, label: "Tables", icon: Users },
    { id: "order" as MobileTab, label: "Order", icon: QrCode },
    { id: "kitchen" as MobileTab, label: "Kitchen", icon: ChefHat, badge: orderCount },
  ];

  return (
    <div className="lg:hidden sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// Tables Grid Component - Optimized for mobile
function TablesGrid({
  selectedTable,
  onSelectTable,
  isMobile,
}: {
  selectedTable: number | null;
  onSelectTable: (tableId: number) => void;
  isMobile?: boolean;
}) {
  return (
    <Card className={isMobile ? "border-0 shadow-none" : "h-full"}>
      <CardContent className={isMobile ? "p-4" : "p-6"}>
        <div className="flex items-center gap-2 mb-4 lg:mb-6">
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <Users className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-base lg:text-lg">Restaurant Floor</h3>
            <p className="text-xs lg:text-sm text-muted-foreground">Select a table to start</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 lg:gap-3">
          {TABLES.map((table) => (
            <button
              key={table.id}
              onClick={() => onSelectTable(table.id)}
              className={`
                p-2 lg:p-4 rounded-lg lg:rounded-xl border-2 transition-all duration-200
                flex flex-col items-center justify-center gap-1 lg:gap-2
                ${
                  selectedTable === table.id
                    ? "border-primary bg-primary/10 shadow-lg scale-105"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                }
              `}
            >
              <div
                className={`
                w-8 h-8 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center
                ${selectedTable === table.id ? "bg-primary text-white" : "bg-muted"}
              `}
              >
                <span className="text-sm lg:text-xl font-bold">{table.id}</span>
              </div>
              <div className="flex items-center gap-0.5 lg:gap-1 text-xs lg:text-sm text-muted-foreground">
                <Users className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                <span>{table.seats}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 lg:mt-6 pt-3 lg:pt-4 border-t">
          <div className="flex items-center justify-center gap-2 lg:gap-3 text-muted-foreground">
            <Phone className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="text-xs lg:text-sm font-medium">Phone AI Agent</span>
            <Badge variant="outline" className="text-[10px] lg:text-xs">
              Coming Soon
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Customer View Component - Optimized for mobile
function CustomerView({
  tableNumber,
  onOrderPlaced,
  onStartOrdering,
  isMobile,
}: {
  tableNumber: number | null;
  onOrderPlaced: () => void;
  onStartOrdering?: () => void;
  isMobile?: boolean;
}) {
  const [showChat, setShowChat] = useState(false);

  // Generate QR code for the table
  const qrCodeData = tableNumber
    ? `https://ordermanagement-3c6ea581a513.herokuapp.com/order?store=${DEMO_RESTAURANT.id}&table=${tableNumber}&lang=en`
    : "";
  const qrCodeUrl = qrCodeData
    ? `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(qrCodeData)}`
    : "";

  if (!tableNumber) {
    return (
      <Card className={isMobile ? "border-0 shadow-none" : "h-full"}>
        <CardContent className="p-4 lg:p-6 flex flex-col items-center justify-center h-full text-center min-h-[200px]">
          <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-muted flex items-center justify-center mb-3 lg:mb-4">
            <QrCode className="w-6 h-6 lg:w-8 lg:h-8 text-muted-foreground" />
          </div>
          <h3 className="text-base lg:text-lg font-semibold mb-2">Select a Table</h3>
          <p className="text-sm text-muted-foreground">
            {isMobile ? "Go to Tables tab to select" : "Click on a table to see the customer ordering experience"}
          </p>
        </CardContent>
      </Card>
    );
  }

  // For mobile, show full screen ordering
  if (isMobile) {
    return (
      <Card className="border-0 shadow-none">
        <CardContent className="p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <QrCode className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Table {tableNumber}</h3>
              <p className="text-xs text-muted-foreground">Customer ordering view</p>
            </div>
          </div>

          {!showChat ? (
            <div className="flex flex-col items-center py-6">
              {/* QR Code */}
              <div className="w-32 h-32 bg-white rounded-xl flex items-center justify-center mb-4 border border-border p-2 shadow-sm">
                <img
                  src={qrCodeUrl}
                  alt={`Table ${tableNumber} QR Code`}
                  className="w-28 h-28"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-1 text-center font-medium">
                Scan to order
              </p>
              <p className="text-xs text-muted-foreground mb-4 text-center">
                Or tap below to try the experience
              </p>

              <Button onClick={() => onStartOrdering?.()} size="default" className="gap-2 w-full max-w-[200px]">
                <MessageCircle className="w-4 h-4" />
                Start Ordering
              </Button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 rounded-lg overflow-hidden border border-border" style={{ height: "50vh" }}>
                <iframe
                  src={`${DEMO_RESTAURANT.orderUrl}&table=${tableNumber}`}
                  className="w-full h-full border-0"
                  title="Restaurant Ordering"
                  allow="microphone"
                />
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" onClick={() => setShowChat(false)} size="sm" className="flex-1">
                  Back
                </Button>
                <Button
                  onClick={() => {
                    onOrderPlaced();
                    setShowChat(false);
                  }}
                  size="sm"
                  className="flex-1"
                >
                  Simulate Order
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  // Desktop view
  return (
    <Card className="h-full">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <QrCode className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Table {tableNumber}</h3>
            <p className="text-sm text-muted-foreground">Customer ordering view</p>
          </div>
        </div>

        {!showChat ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* QR Code */}
            <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center mb-4 border border-border p-2 shadow-sm">
              <img
                src={qrCodeUrl}
                alt={`Table ${tableNumber} QR Code`}
                className="w-36 h-36"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="text-sm text-muted-foreground mb-2 text-center font-medium">
              Scan to order from Table {tableNumber}
            </p>
            <p className="text-sm text-muted-foreground mb-6 text-center">
              Or click below to try the ordering experience
            </p>

            <Button onClick={() => setShowChat(true)} size="lg" className="gap-2">
              <MessageCircle className="w-5 h-5" />
              Start Ordering
            </Button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 rounded-lg overflow-hidden border border-border">
              <iframe
                src={`${DEMO_RESTAURANT.orderUrl}&table=${tableNumber}`}
                className="w-full h-full border-0"
                style={{ minHeight: "400px" }}
                title="Restaurant Ordering"
                allow="microphone"
              />
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" onClick={() => setShowChat(false)} className="flex-1">
                Back to QR
              </Button>
              <Button
                onClick={() => {
                  onOrderPlaced();
                  setShowChat(false);
                }}
                className="flex-1"
              >
                Simulate Order Sent
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// KDS (Kitchen Display System) Component - Optimized for mobile
function KDSView({ orders, isMobile }: { orders: KDSOrder[]; isMobile?: boolean }) {
  const [localOrders, setLocalOrders] = useState<KDSOrder[]>(orders);

  useEffect(() => {
    setLocalOrders(orders);
  }, [orders]);

  const updateOrderStatus = (orderId: string, newStatus: KDSOrder["status"]) => {
    setLocalOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order))
    );
  };

  const getStatusColor = (status: KDSOrder["status"]) => {
    switch (status) {
      case "new":
        return "bg-red-500";
      case "preparing":
        return "bg-yellow-500";
      case "ready":
        return "bg-green-500";
    }
  };

  const getStatusIcon = (status: KDSOrder["status"]) => {
    switch (status) {
      case "new":
        return <Clock className="w-3 h-3 lg:w-4 lg:h-4" />;
      case "preparing":
        return <Loader2 className="w-3 h-3 lg:w-4 lg:h-4 animate-spin" />;
      case "ready":
        return <CheckCircle2 className="w-3 h-3 lg:w-4 lg:h-4" />;
    }
  };

  return (
    <Card className={isMobile ? "border-0 shadow-none" : "h-full"}>
      <CardContent className={isMobile ? "p-4" : "p-6"}>
        <div className="flex items-center gap-2 mb-4 lg:mb-6">
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
            <ChefHat className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-base lg:text-lg">Kitchen Display</h3>
            <p className="text-xs lg:text-sm text-muted-foreground">
              {localOrders.length} active order{localOrders.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {localOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 lg:py-12 text-center">
            <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-muted flex items-center justify-center mb-3 lg:mb-4">
              <ChefHat className="w-6 h-6 lg:w-8 lg:h-8 text-muted-foreground" />
            </div>
            <h4 className="font-medium text-sm lg:text-base mb-1 lg:mb-2">No Active Orders</h4>
            <p className="text-xs lg:text-sm text-muted-foreground">
              Orders appear when customers order
            </p>
          </div>
        ) : (
          <div className="space-y-3 lg:space-y-4 max-h-[50vh] lg:max-h-[400px] overflow-y-auto">
            {localOrders.map((order) => (
              <div
                key={order.id}
                className="p-3 lg:p-4 rounded-lg border border-border bg-card"
              >
                <div className="flex items-center justify-between mb-2 lg:mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm lg:text-lg">Table {order.tableNumber}</span>
                    <Badge className={`${getStatusColor(order.status)} text-white gap-1 text-[10px] lg:text-xs py-0.5`}>
                      {getStatusIcon(order.status)}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </div>
                  <span className="text-[10px] lg:text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="space-y-0.5 lg:space-y-1 mb-2 lg:mb-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-xs lg:text-sm">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      {item.notes && (
                        <span className="text-muted-foreground italic text-[10px] lg:text-xs">{item.notes}</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  {order.status === "new" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateOrderStatus(order.id, "preparing")}
                      className="flex-1 text-xs h-8"
                    >
                      Start
                    </Button>
                  )}
                  {order.status === "preparing" && (
                    <Button
                      size="sm"
                      onClick={() => updateOrderStatus(order.id, "ready")}
                      className="flex-1 text-xs h-8"
                    >
                      Ready
                    </Button>
                  )}
                  {order.status === "ready" && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        setLocalOrders((prev) => prev.filter((o) => o.id !== order.id))
                      }
                      className="flex-1 text-xs h-8"
                    >
                      Done
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Full Screen Order Modal for Mobile
function FullScreenOrderModal({
  open,
  onClose,
  tableNumber,
  onOrderPlaced,
}: {
  open: boolean;
  onClose: () => void;
  tableNumber: number;
  onOrderPlaced: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b bg-background/95 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <UtensilsCrossed className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm">Table {tableNumber}</p>
            <p className="text-xs text-muted-foreground">Ordering</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Iframe */}
      <div className="flex-1 min-h-0">
        <iframe
          src={`${DEMO_RESTAURANT.orderUrl}&table=${tableNumber}`}
          className="w-full h-full border-0"
          title="Restaurant Ordering"
          allow="microphone"
        />
      </div>

      {/* Footer */}
      <div className="p-3 border-t bg-background/95 backdrop-blur-sm">
        <Button
          onClick={() => {
            onOrderPlaced();
            onClose();
          }}
          className="w-full"
          size="sm"
        >
          Simulate Order Placed
        </Button>
      </div>
    </div>
  );
}

export default function RestaurantDemo() {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [orders, setOrders] = useState<KDSOrder[]>([]);
  const [mobileTab, setMobileTab] = useState<MobileTab>("tables");
  const [mobileOrderModalOpen, setMobileOrderModalOpen] = useState(false);

  // Auto-switch to order tab when table is selected on mobile
  const handleTableSelect = (tableId: number) => {
    setSelectedTable(tableId);
    setMobileTab("order");
  };

  // Handle order placed simulation
  const handleOrderPlaced = () => {
    if (!selectedTable) return;

    const newOrder: KDSOrder = {
      id: `order-${Date.now()}`,
      tableNumber: selectedTable,
      items: [
        { name: "Margherita Pizza", quantity: 1 },
        { name: "Caesar Salad", quantity: 2 },
        { name: "Tiramisu", quantity: 1, notes: "No nuts" },
      ],
      status: "new",
      createdAt: new Date(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setMobileTab("kitchen");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      {/* Hero Section - Compact on mobile */}
      <section className="relative pt-20 pb-6 lg:pt-32 lg:pb-16 min-h-[40vh] lg:min-h-[50vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/restaurant/demo-restaurant-hero.jpg"
            srcSet="/images/restaurant/demo-restaurant-hero-640.jpg 640w, /images/restaurant/demo-restaurant-hero-1280.jpg 1280w, /images/restaurant/demo-restaurant-hero.jpg 1920w"
            sizes="100vw"
            alt="Interactive demo of Restaurant AI ordering system"
            className="w-full h-full object-cover object-top sm:object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/60 to-primary/40" />
        </div>

        <div className="container relative z-10">
          <div className="text-center px-4">
            <Badge className="mb-2 lg:mb-4 text-xs bg-white/20 text-white border-white/30 backdrop-blur-sm">Restaurant Demo</Badge>
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-2 lg:mb-6 text-white drop-shadow-lg">
              Restaurant{" "}
              <span className="text-gold-gradient">AI Ordering</span>
            </h1>
            <p className="text-sm lg:text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md hidden lg:block">
              Experience table ordering with QR codes and watch orders flow to the kitchen
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Tab Navigation */}
      <MobileTabNav
        activeTab={mobileTab}
        onTabChange={setMobileTab}
        orderCount={orders.length}
      />

      {/* Interactive Demo Section */}
      <section className="py-4 lg:py-24 flex-1">
        <div className="container px-2 lg:px-4">
          {/* Desktop: 3-column grid */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <TablesGrid selectedTable={selectedTable} onSelectTable={setSelectedTable} />
            <CustomerView tableNumber={selectedTable} onOrderPlaced={handleOrderPlaced} />
            <KDSView orders={orders} />
          </div>

          {/* Mobile: Single panel based on active tab */}
          <div className="lg:hidden">
            {mobileTab === "tables" && (
              <TablesGrid
                selectedTable={selectedTable}
                onSelectTable={handleTableSelect}
                isMobile
              />
            )}
            {mobileTab === "order" && (
              <CustomerView
                tableNumber={selectedTable}
                onOrderPlaced={handleOrderPlaced}
                onStartOrdering={() => setMobileOrderModalOpen(true)}
                isMobile
              />
            )}
            {mobileTab === "kitchen" && (
              <KDSView orders={orders} isMobile />
            )}
          </div>

          {/* How it works - Hidden on mobile */}
          <div className="mt-16 max-w-4xl mx-auto hidden lg:block">
            <h2 className="text-2xl font-bold text-center mb-8">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-2">Select Table</h3>
                <p className="text-sm text-muted-foreground">
                  Customer scans QR code on their table or clicks to start ordering
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-2">Browse & Order</h3>
                <p className="text-sm text-muted-foreground">
                  View menu, customize items, and place order with AI assistance
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-2">Kitchen Receives</h3>
                <p className="text-sm text-muted-foreground">
                  Orders appear instantly on KDS for kitchen staff to prepare
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Compact on mobile */}
      <section className="py-8 lg:py-24 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container text-center px-4">
          <h2 className="text-xl lg:text-4xl font-bold mb-2 lg:mb-4">Ready to Transform Your Restaurant?</h2>
          <p className="text-sm lg:text-xl mb-4 lg:mb-8 opacity-90">
            Book a live demo with our team
          </p>
          <Button size="default" variant="secondary" asChild className="lg:hidden">
            <Link href="/contact">
              Book Demo
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild className="hidden lg:inline-flex">
            <Link href="/contact">
              Book Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Mobile Full Screen Order Modal */}
      {selectedTable && (
        <FullScreenOrderModal
          open={mobileOrderModalOpen}
          onClose={() => setMobileOrderModalOpen(false)}
          tableNumber={selectedTable}
          onOrderPlaced={handleOrderPlaced}
        />
      )}

      <Footer />
    </div>
  );
}
