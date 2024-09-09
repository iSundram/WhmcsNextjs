import { UserAvatar } from '../user-avatar'

export default function UserAvatarExample() {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-2">User Avatar Example</h3>
      <p className="text-muted-foreground mb-4">Click on the avatar to see the dropdown menu</p>
      <UserAvatar />
    </div>
  )
}