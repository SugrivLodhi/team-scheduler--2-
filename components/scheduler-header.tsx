import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SchedulerHeader() {
  return (
  <div className="grid grid-cols-3 items-center px-6 py-4 border-b border-gray-200">
  {/* Left section (start/left aligned) */}
  <div className="flex items-center gap-0.5 justify-start">
    <Button variant="ghost" size="sm">
      <ChevronLeft className="h-4 w-4" />
    </Button>
    <h1 className="text-lg font-medium text-gray-900">November 2024</h1>
  </div>

  {/* Middle section (centered) */}
  <div className="flex items-center gap-6 justify-center">
    <button className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Events</button>
    <button className="text-sm font-medium text-gray-900 border-b-2 border-blue-500 pb-1">
      Team View
    </button>
    <button className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
      Team Tracking
    </button>
  </div>

  {/* Right section (empty but aligned to end) */}
  <div className="flex justify-end items-center"></div>
</div>


  )
}
