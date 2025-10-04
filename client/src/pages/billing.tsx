import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Search, Filter, Download, Eye, DollarSign, Receipt, Calendar } from "lucide-react"

const invoices = [
  {
    id: "INV-2024-156",
    description: "VPS Cloud Server - Monthly",
    amount: 79.99,
    status: "Paid",
    date: "2024-12-01",
    dueDate: "2024-12-15",
    paidDate: "2024-12-14",
    paymentMethod: "Credit Card"
  },
  {
    id: "INV-2024-155", 
    description: "Business Hosting Pro - Monthly",
    amount: 29.99,
    status: "Paid",
    date: "2024-11-25",
    dueDate: "2024-12-10",
    paidDate: "2024-12-09",
    paymentMethod: "PayPal"
  },
  {
    id: "INV-2024-154",
    description: "Domain Renewal - mycompany.net",
    amount: 15.99,
    status: "Pending",
    date: "2024-12-18",
    dueDate: "2024-12-25",
    paidDate: null,
    paymentMethod: null
  },
  {
    id: "INV-2024-153",
    description: "WordPress Hosting - Monthly",
    amount: 19.99,
    status: "Overdue",
    date: "2024-11-20",
    dueDate: "2024-12-05",
    paidDate: null,
    paymentMethod: null
  }
]

const transactions = [
  {
    id: "TXN-789456",
    invoice: "INV-2024-156",
    amount: 79.99,
    method: "Credit Card ****1234",
    date: "2024-12-14",
    status: "Completed"
  },
  {
    id: "TXN-789455",
    invoice: "INV-2024-155",
    amount: 29.99,
    method: "PayPal",
    date: "2024-12-09", 
    status: "Completed"
  },
  {
    id: "TXN-789454",
    invoice: "INV-2024-152",
    amount: 199.99,
    method: "Credit Card ****1234",
    date: "2024-11-15",
    status: "Completed"
  }
]

export default function Billing() {
  return (
    <Layout title="Billing & Payments">
      <div className="space-y-6 py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Billing & Payments</h1>
            <p className="text-muted-foreground">Manage your invoices, payments, and billing information</p>
          </div>
          <Button>
            <CreditCard className="mr-2 h-4 w-4" />
            Add Payment Method
          </Button>
        </div>

        {/* Billing Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-2xl font-bold">$145.97</div>
                  <p className="text-sm text-muted-foreground">Total Paid</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Receipt className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">$35.98</div>
                  <p className="text-sm text-muted-foreground">Outstanding</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                <div>
                  <div className="text-2xl font-bold">Dec 25</div>
                  <p className="text-sm text-muted-foreground">Next Due Date</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-purple-500" />
                <div>
                  <div className="text-2xl font-bold">****1234</div>
                  <p className="text-sm text-muted-foreground">Default Payment</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="invoices" className="space-y-6">
          <TabsList>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="payment-methods">Payment Methods</TabsTrigger>
          </TabsList>

          <TabsContent value="invoices" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search invoices..."
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export All
              </Button>
            </div>

            {/* Invoices List */}
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <Card key={invoice.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <Receipt className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-lg">{invoice.id}</div>
                          <div className="text-sm text-muted-foreground">{invoice.description}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Created: {invoice.date} • Due: {invoice.dueDate}
                            {invoice.paidDate && ` • Paid: ${invoice.paidDate}`}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">${invoice.amount}</div>
                        <Badge 
                          variant={
                            invoice.status === "Paid" ? "default" : 
                            invoice.status === "Overdue" ? "destructive" : "secondary"
                          }
                        >
                          {invoice.status}
                        </Badge>
                        <div className="flex space-x-2 mt-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          {(invoice.status === "Pending" || invoice.status === "Overdue") && (
                            <Button size="sm">
                              Pay Now
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            {/* Transactions List */}
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <Card key={transaction.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-lg">{transaction.id}</div>
                          <div className="text-sm text-muted-foreground">Invoice: {transaction.invoice}</div>
                          <div className="text-sm text-muted-foreground">{transaction.method}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">${transaction.amount}</div>
                        <Badge variant="default">{transaction.status}</Badge>
                        <div className="text-xs text-muted-foreground mt-1">{transaction.date}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="payment-methods" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Credit Card</CardTitle>
                  <CardDescription>Visa ending in 1234</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Expires:</span> 12/2025
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Status:</span> 
                      <Badge className="ml-2" variant="default">Default</Badge>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="outline" size="sm">Remove</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>PayPal</CardTitle>
                  <CardDescription>john.doe@example.com</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Status:</span> 
                      <Badge className="ml-2" variant="outline">Active</Badge>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="outline" size="sm">Remove</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}