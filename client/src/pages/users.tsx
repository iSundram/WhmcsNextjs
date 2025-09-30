import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserAvatar } from "@/components/user-avatar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, UserPlus, Search, Filter, MoreHorizontal, Mail, Phone, Calendar, Shield } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const mockUsers = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@company.com",
    role: "Admin",
    status: "active",
    avatar: "/api/placeholder/40/40",
    joinDate: "2023-01-15",
    lastLogin: "2024-01-15 09:30",
    department: "Engineering"
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@company.com", 
    role: "User",
    status: "active",
    avatar: "/api/placeholder/40/40",
    joinDate: "2023-03-22",
    lastLogin: "2024-01-14 16:45",
    department: "Marketing"
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol.davis@company.com",
    role: "Manager",
    status: "inactive",
    avatar: "/api/placeholder/40/40",
    joinDate: "2022-11-08",
    lastLogin: "2024-01-10 11:20",
    department: "Sales"
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@company.com",
    role: "User",
    status: "active",
    avatar: "/api/placeholder/40/40",
    joinDate: "2023-07-12",
    lastLogin: "2024-01-15 08:15",
    department: "Support"
  },
  {
    id: 5,
    name: "Eva Brown",
    email: "eva.brown@company.com",
    role: "Admin",
    status: "pending",
    avatar: "/api/placeholder/40/40",
    joinDate: "2024-01-14",
    lastLogin: "Never",
    department: "HR"
  }
]

const userStats = [
  { label: "Total Users", value: "2,543", change: "+12%", icon: Users },
  { label: "Active Users", value: "2,187", change: "+8%", icon: Shield },
  { label: "New This Month", value: "89", change: "+23%", icon: UserPlus },
  { label: "Pending Approval", value: "12", change: "-5%", icon: Calendar },
]

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTab, setSelectedTab] = useState("all")

  const style = {
    "--sidebar-width": "14rem",
    "--sidebar-width-icon": "4rem",
  }

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesTab = selectedTab === "all" || 
                      (selectedTab === "active" && user.status === "active") ||
                      (selectedTab === "inactive" && user.status === "inactive") ||
                      (selectedTab === "pending" && user.status === "pending")
    
    return matchesSearch && matchesTab
  })

  const handleUserAction = (action: string, userId: number) => {
    console.log(`${action} user ${userId}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100"
      case "inactive": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"  
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Admin": return "bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100"
      case "Manager": return "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100"
      case "User": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"
    }
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <SidebarTrigger />
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <UserAvatar />
            </div>
          </header>
          <main className="flex-1 overflow-auto bg-background">
            <div className="space-y-6 p-6 max-w-7xl mx-auto">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">User Management</h1>
                  <p className="text-muted-foreground">
                    Manage user accounts, permissions, and access levels
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <Button>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add User
                  </Button>
                </div>
              </div>

              {/* User Statistics */}
              <div className="grid gap-4 md:grid-cols-4">
                {userStats.map((stat, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                      <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Search and Filters */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Users</CardTitle>
                      <CardDescription>Manage your team members and their access</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search users..."
                          className="pl-8 w-64"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
                    <TabsList>
                      <TabsTrigger value="all">All Users ({mockUsers.length})</TabsTrigger>
                      <TabsTrigger value="active">
                        Active ({mockUsers.filter(u => u.status === 'active').length})
                      </TabsTrigger>
                      <TabsTrigger value="inactive">
                        Inactive ({mockUsers.filter(u => u.status === 'inactive').length})
                      </TabsTrigger>
                      <TabsTrigger value="pending">
                        Pending ({mockUsers.filter(u => u.status === 'pending').length})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value={selectedTab} className="space-y-4">
                      {filteredUsers.length > 0 ? (
                        <div className="space-y-4">
                          {filteredUsers.map((user) => (
                            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                              <div className="flex items-center space-x-4">
                                <Avatar>
                                  <AvatarImage src={user.avatar} alt={user.name} />
                                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h3 className="font-semibold">{user.name}</h3>
                                    <Badge className={getRoleColor(user.role)}>
                                      {user.role}
                                    </Badge>
                                    <Badge className={getStatusColor(user.status)}>
                                      {user.status}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Mail className="h-3 w-3" />
                                      {user.email}
                                    </span>
                                    <span>{user.department}</span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      Joined {user.joinDate}
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    Last login: {user.lastLogin}
                                  </p>
                                </div>
                              </div>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => handleUserAction('view', user.id)}>
                                    View Profile
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleUserAction('edit', user.id)}>
                                    Edit User
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleUserAction('permissions', user.id)}>
                                    Manage Permissions
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    onClick={() => handleUserAction(user.status === 'active' ? 'deactivate' : 'activate', user.id)}
                                  >
                                    {user.status === 'active' ? 'Deactivate' : 'Activate'}
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    onClick={() => handleUserAction('delete', user.id)}
                                    className="text-red-600"
                                  >
                                    Delete User
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                          <h3 className="text-lg font-semibold mb-2">No Users Found</h3>
                          <p className="text-muted-foreground">
                            {searchTerm ? "Try adjusting your search terms" : "No users match the selected filter"}
                          </p>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}