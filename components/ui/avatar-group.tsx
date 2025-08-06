import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { User } from "@/types/dashboard"

interface AvatarGroupProps {
  users: User[]
  maxVisible?: number
  size?: "sm" | "md" | "lg"
}

export function AvatarGroup({ users, maxVisible = 3, size = "md" }: AvatarGroupProps) {
  const visibleUsers = users.slice(0, maxVisible)
  const remainingCount = users.length - maxVisible

  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  }

  return (
    <div className="flex items-center">
      {visibleUsers.map((user, index) => (
        <Avatar
          key={user.id}
          className={`${sizeClasses[size]} border-2 border-white hover-scale transition-all-smooth cursor-pointer hover-glow animate-fade-in-scale`}
          style={{ 
            animationDelay: `${index * 100}ms`,
            marginLeft: index === 0 ? '0' : '-12px',
            zIndex: visibleUsers.length - index
          }}
        >
          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
          <AvatarFallback className="text-xs transition-colors-smooth hover:bg-teal-100">
            {user.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
      ))}
      {remainingCount > 0 && (
        <div
          className={`${sizeClasses[size]} rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium text-muted-foreground hover-scale transition-all-smooth cursor-pointer hover:bg-teal-100 hover:text-teal-700 animate-fade-in-scale`}
          style={{ 
            animationDelay: `${visibleUsers.length * 100}ms`,
            marginLeft: '-12px',
            zIndex: 0
          }}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  )
}
