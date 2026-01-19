import { daysInMonth, formatMonthTitle, startOfMonth, weekdayIndexMon0 } from '../lib/date.js'
import { SLOT, SLOT_LABEL } from '../lib/db.js'

function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function CalendarMonth({ monthDate, getSlotStatus, onPick }) {
  const monthStart = startOfMonth(monthDate)
  const title = formatMonthTitle(monthStart)
  const totalDays = daysInMonth(monthStart)
  const startOffset = weekdayIndexMon0(monthStart) // 0..6

  const cells = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let day = 1; day <= totalDays; day++) {
    cells.push(new Date(monthStart.getFullYear(), monthStart.getMonth(), day))
  }
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div className="calendar">
      <div className="calendarHeader">
        <div className="calendarTitle">{title}</div>
        <div className="calendarLegend">
          <span className="dot available" /> Available
          <span className="dot booked" /> Booked
        </div>
      </div>

      <div className="calendarGrid">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((w) => (
          <div key={w} className="calDow">
            {w}
          </div>
        ))}

        {cells.map((d, idx) => {
          if (!d) return <div key={idx} className="calCell empty" />

          const afternoon = getSlotStatus(d, SLOT.AFTERNOON)
          const night = getSlotStatus(d, SLOT.NIGHT)

          return (
            <div key={idx} className="calCell">
              <div className="calDay">{d.getDate()}</div>
              <div className="calSlots">
                {[SLOT.AFTERNOON, SLOT.NIGHT].map((slot) => {
                  const st = slot === SLOT.AFTERNOON ? afternoon : night
                  const disabled = st === 'booked'
                  return (
                    <button
                      key={slot}
                      className={cx('slotPill', st === 'booked' ? 'booked' : 'available')}
                      onClick={() => onPick(d, slot)}
                      disabled={disabled}
                      title={`${SLOT_LABEL[slot]}: ${st}`}
                    >
                      {SLOT_LABEL[slot]}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

