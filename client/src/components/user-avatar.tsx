import { User, Settings, LogOut } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import avatarImage from "@assets/generated_images/Professional_user_avatar_ef0dbfcf.png"

// todo: remove mock functionality - replace with real user data
const mockUser = {
  name: "John Doe",
  email: "john.doe@company.com",
  role: "Senior Developer"
}

export function UserAvatar() {
  const handleEditProfile = () => {
    console.log("Edit profile clicked")
  }

  const handleAccountSettings = () => {
    console.log("Account settings clicked") 
  }

  const handleLogout = () => {
    console.log("Logout clicked")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="h-10 w-10 cursor-pointer hover-elevate" data-testid="button-user-avatar">
          <AvatarImage src={avatarImage} alt={mockUser.name} />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none" data-testid="text-user-name">
              {mockUser.name}
            </p>
            <p className="text-xs leading-none text-muted-foreground" data-testid="text-user-email">
              {mockUser.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleEditProfile} data-testid="button-edit-profile">
          <User className="mr-2 h-4 w-4" />
          <span>Edit Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleAccountSettings} data-testid="button-account-settings">
          <Settings className="mr-2 h-4 w-4" />
          <span>Account Settings</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}