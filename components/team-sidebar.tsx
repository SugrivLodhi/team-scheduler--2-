const teamMembers = [
  { id: 1, name: "Member 1", status: "available", color: "bg-green-500" },
  { id: 2, name: "Member 2", status: "busy", color: "bg-red-500" },
  { id: 3, name: "Member 3", status: "available", color: "bg-green-500" },
  { id: 4, name: "Member 4", status: "available", color: "bg-green-500" },
  { id: 5, name: "Member 5", status: "available", color: "bg-green-500" },
  { id: 6, name: "Member 6", status: "busy", color: "bg-red-500" },
  { id: 7, name: "Member 7", status: "busy", color: "bg-purple-500" },
  { id: 8, name: "Member 8", status: "available", color: "bg-green-500" },
  { id: 9, name: "Member 9", status: "available", color: "bg-green-500" },
  { id: 10, name: "Member 10", status: "available", color: "bg-green-500" },
  { id: 11, name: "Member 11", status: "available", color: "bg-green-500" },
]

export function TeamSidebar() {
  return (
    <div className="w-28 sm:w-36 md:w-48 lg:w-56 xl:w-64 border-r border-gray-200 bg-white flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-gray-200">
        <h3 className="text-sm md:text-base font-medium text-gray-900">Team</h3>
      </div>

      {/* Members list */}
      <div className="overflow-y-auto flex-1">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 transition-colors"
          >
            <div className={`w-2 h-2 rounded-full ${member.color}`} />
            <span className="text-xs sm:text-sm text-gray-700 truncate">
              {member.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
