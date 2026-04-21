
import { LoaderIcon } from "lucide-react"
import { cn } from "@/lib/utils"
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export function LoadingContent() {
  return (
    <div className="flex items-center gap-4">
      <Spinner  className="size-30 flex-1 w-full my-40 mx-4"/>
    </div>
  )
}