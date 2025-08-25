interface Appointment {
  id: number
  title: string
  time: string
  row: number
  col: number
  span: number
}

interface AppointmentBlockProps {
  appointment: Appointment
}

export function AppointmentBlock({ appointment }: AppointmentBlockProps) {
  return (
    <div className="absolute inset-1 bg-blue-100 border border-blue-200 rounded p-1 hover:bg-blue-200 transition-colors cursor-pointer">
      <div className="text-xs font-medium text-gray-900 truncate">{appointment.title}</div>
      <div className="text-xs text-gray-700 truncate">{appointment.time}</div>
    </div>
  )
}
