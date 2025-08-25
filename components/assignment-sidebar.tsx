import { Button } from "@/components/ui/button"

const assignments = [
  {
    id: 1,
    name: "Cameron Williamson",
    jobId: "JOB106731",
    address: "4140 Parker Rd, Allentown, New Mexico 31134",
    status: "pending",
  },
  {
    id: 2,
    name: "Cameron Williamson",
    jobId: "JOB106731",
    address: "4140 Parker Rd, Allentown, New Mexico 31134",
    status: "pending",
  },
  {
    id: 3,
    name: "Cameron Williamson",
    jobId: "JOB106731",
    address: "4140 Parker Rd, Allentown, New Mexico 31134",
    status: "pending",
  },
  {
    id: 4,
    name: "Cameron Williamson",
    jobId: "JOB106731",
    address: "4140 Parker Rd, Allentown, New Mexico 31134",
    status: "pending",
  },
]

export function AssignmentSidebar() {
  return (
    <div className="w-80 border-l border-gray-200 bg-white">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-center gap-2">
          <h3 className="text-sm font-medium text-gray-900">Assign All</h3>
         <Button
  size="sm"
  className="text-gray-600  text-lg hover:bg-blue-50 bg-transparent border-0 focus:outline-none focus:ring-0 shadow-none"
>
  +
</Button>

        </div>
      </div>

      <div className="overflow-y-auto">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">{assignment.name}</h4>
                <p className="text-xs  text-gray-600 font-medium mt-1">{assignment.jobId}</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{assignment.address}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="ml-2  text-gray-600 border-blue-200 hover:bg-blue-50 shrink-0 bg-transparent"
              >
                Assign
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
