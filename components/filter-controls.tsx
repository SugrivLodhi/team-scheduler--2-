import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FilterControls() {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between px-3 sm:px-4 md:px-6 py-3 border-b border-gray-200 bg-gray-50 gap-3 md:gap-0">
      {/* Left section (Status + Team) */}
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="text-sm text-gray-600">Status</span>
          <Button variant="outline" size="sm" className="h-8 min-w-[60px] bg-transparent">
            <ChevronDown className="h-3 w-3 ml-1" />
          </Button>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="text-sm text-gray-600">Team</span>
          <Button variant="outline" size="sm" className="h-8 min-w-[60px] bg-transparent">
            <ChevronDown className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>

      {/* Right section */}
      <div className="flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-6 lg:gap-10">
        {/* Time filter */}
        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="text-sm text-gray-600 whitespace-nowrap">1 hour</span>
          <Button variant="outline" size="sm" className="h-8 min-w-[60px] bg-transparent">
            <ChevronDown className="h-3 w-3 ml-1" />
          </Button>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="text-sm text-gray-600">Day</span>
          <Button variant="outline" size="sm" className="h-8 min-w-[60px] bg-transparent">
            <ChevronDown className="h-3 w-3 ml-1" />
          </Button>
        </div>

        {/* Today navigation */}
        <div className="inline-flex items-center border rounded-md overflow-hidden">
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 bg-transparent rounded-none border-0 border-r flex items-center justify-center"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-8 bg-transparent rounded-none border-0 font-medium px-3"
          >
            Today
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 bg-transparent rounded-none border-0 border-l flex items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Assignment labels grouped */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Assigned</span>
          <span className="text-sm text-gray-600">Unassigned</span>
        </div>
      </div>
    </div>
  )
}
