import { AppointmentBlock } from "./appointment-block"

const timeSlots = [
  "6am", "7am", "8am", "9am", "10am",
  "11am", "12pm", "1pm", "2pm"
]

const appointments = [
  { id: 1, title: "Client Name", time: "10:30 am - 10:45 am", row: 1, col: 5, span: 1 },
  { id: 2, title: "Client Name", time: "8:00 am - 8:30 am", row: 2, col: 3, span: 1 },
  { id: 3, title: "Client Name", time: "9:30 am - 10:00 am", row: 5, col: 4, span: 1 },
  { id: 4, title: "Client Name", time: "11:30 am - 12:00 pm", row: 7, col: 6, span: 1 },
  { id: 5, title: "Client Name", time: "1:15 pm - 2:00 pm", row: 7, col: 8, span: 1 },
  { id: 6, title: "Client Name", time: "12:30 am - 1:00 pm", row: 11, col: 7, span: 1 },
]

export function CalendarGrid() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="min-w-full">
        {/* Time header */}
        <div className="grid grid-cols-[80px_repeat(9,minmax(100px,1fr))] border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
          {/* Empty corner */}
          <div className="p-2 md:p-3"></div>
          {timeSlots.map((time) => (
            <div
              key={time}
              className="p-2 md:p-3 text-center text-xs md:text-sm font-medium text-gray-600 border-l border-gray-200"
            >
              {time}
            </div>
          ))}
        </div>

        {/* Calendar rows */}
        <div className="relative">
          {Array.from({ length: 11 }, (_, i) => (
            <div
              key={i}
              className="grid grid-cols-[80px_repeat(9,minmax(100px,1fr))] border-b border-gray-100 min-h-[50px] md:min-h-[60px]"
            >
              {/* Left column (row labels if needed) */}
              <div className="border-r border-gray-200 bg-gray-50"></div>

              {/* Time slots */}
              {timeSlots.map((_, timeIndex) => (
                <div
                  key={timeIndex}
                  className="border-l border-gray-100 relative"
                >
                  {/* Render appointments */}
                  {appointments
                    .filter((apt) => apt.row === i + 1 && apt.col === timeIndex + 1)
                    .map((apt) => (
                      <AppointmentBlock key={apt.id} appointment={apt} />
                    ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
