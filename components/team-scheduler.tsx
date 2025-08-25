import { SchedulerHeader } from "./scheduler-header"
import { FilterControls } from "./filter-controls"
import { TeamSidebar } from "./team-sidebar"
import { CalendarGrid } from "./calendar-grid"
import { AssignmentSidebar } from "./assignment-sidebar"

export function TeamScheduler() {
  return (
    <div className="h-screen flex flex-col bg-white rounded-lg shadow-sm m-4 overflow-hidden">
      {/* Header */}
      <SchedulerHeader />

      {/* Filters */}
      <FilterControls />

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        {/* Team Sidebar */}
        <div className="lg:w-1/5 w-full lg:flex-shrink-0 border-r border-gray-200 hidden md:block">
          <TeamSidebar />
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 overflow-auto">
          <CalendarGrid />
        </div>

        {/* Assignment Sidebar */}
        <div className="lg:w-1/4 w-full lg:flex-shrink-0 border-l border-gray-200 hidden xl:block">
          <AssignmentSidebar />
        </div>
      </div>
    </div>
  )
}
