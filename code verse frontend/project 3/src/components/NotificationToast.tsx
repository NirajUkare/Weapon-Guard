"use client"
import React from "react"
import { X } from "lucide-react"
import { Button } from "../components/ui/button"
import { cn } from "../lib/utils"

interface NotificationToastProps {
  type: "success" | "error" | "warning" | "info"
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  onClose?: () => void
}

const NotificationToast: React.FC<NotificationToastProps> = ({
  type,
  title,
  description,
  actionLabel,
  onAction,
  onClose,
}) => {
  const styles = {
    success: { bg: "bg-green-500/10", color: "text-green-600", border: "border-green-500/20" },
    error: { bg: "bg-red-500/10", color: "text-red-600", border: "border-red-500/20" },
    warning: { bg: "bg-yellow-500/10", color: "text-yellow-600", border: "border-yellow-500/20" },
    info: { bg: "bg-blue-500/10", color: "text-blue-600", border: "border-blue-500/20" },
  }[type]

  return (
    <div
      className={cn(
        "relative flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 shadow-md bg-background",
        styles.border
      )}
    >
      {/* Icon Bubble */}
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${styles.bg}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${styles.color.replace("text", "bg")}`} />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <p className={`text-sm font-semibold ${styles.color}`}>{title}</p>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}

        {actionLabel && onAction && (
          <Button
            size="sm"
            variant="outline"
            className="mt-2 h-7 rounded-lg text-xs"
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        )}
      </div>

      {/* Close Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default NotificationToast
