import React, { useMemo, useState } from "react";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const THEME = {
  bg: "#ffffff",
  border: "#e2e8f0",
  headerBgStart: "#f8fafc",
  headerBgEnd: "#f1f5f9",
  textMain: "#1e293b",
  textSub: "#94a3b8",
  textMuted: "#cbd5e1",
  textDark: "#334155",
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  primaryLight: "#eff6ff",
  shadow: "rgba(37, 99, 235, 0.2)",
  highlightBg: "#f1f5f9",
};

const isSameDate = (a, b) =>
  a &&
  b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatDateForInput = (date) => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const Calendar = ({
  date,
  onDateSelect,
  className = "",
  id = "calendar-node",
}) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const monthLabel = useMemo(() => {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
    }).format(date);
  }, [date]);

  const days = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay(); // 0 is Sunday
    const today = new Date();

    const grid = [];

    for (let i = 0; i < 42; i++) {
      const cellDate = new Date(year, month, 1 - startOffset + i);

      grid.push({
        date: cellDate,
        isCurrentMonth: cellDate.getMonth() === month,
        isToday: isSameDate(cellDate, today),
        isSelected: isSameDate(cellDate, date),
      });
    }

    return grid;
  }, [year, month, date]);

  return (
    <div
      id={id}
      className={`rounded-xl shadow-lg w-full max-w-[350px] select-none overflow-hidden ${className}`}
      style={{ backgroundColor: THEME.bg, border: `1px solid ${THEME.border}` }}
      data-testid="calendar-component"
    >
      {/* Header */}
      <div
        className="px-4 py-4 text-center"
        style={{
          background: `linear-gradient(to right, ${THEME.headerBgStart}, ${THEME.headerBgEnd})`,
          borderBottom: `1px solid ${THEME.border}`,
        }}
      >
        <h2
          className="font-bold text-lg tracking-tight"
          style={{ color: THEME.textMain }}
        >
          {monthLabel}
        </h2>
      </div>

      <div className="p-4" style={{ backgroundColor: THEME.bg }}>
        <div className="grid grid-cols-7 mb-3">
          {WEEK_DAYS.map((day) => (
            <div
              key={day}
              className="text-xs text-center font-bold uppercase tracking-wider"
              style={{ color: THEME.textSub }}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-2 gap-x-1">
          {days.map((item) => {
            const isSelected = item.isSelected;
            const isToday = item.isToday && !isSelected;
            const isCurrentMonth = item.isCurrentMonth;
            let cellStyle = {
              color: THEME.textDark,
              backgroundColor: "transparent",
              border: "1px solid transparent",
            };

            if (!isCurrentMonth) {
              cellStyle.color = THEME.textMuted;
            }

            if (isToday) {
              cellStyle.backgroundColor = THEME.highlightBg;
              cellStyle.color = THEME.primary;
              cellStyle.fontWeight = "bold";
              cellStyle.border = `1px solid ${THEME.border}`;
            }

            if (isSelected) {
              cellStyle.backgroundColor = THEME.primary;
              cellStyle.color = "#ffffff";
              cellStyle.fontWeight = "600";
              cellStyle.boxShadow = `0 4px 6px -1px ${THEME.shadow}`;
              cellStyle.transform = "scale(1.05)";
            }

            return (
              <div
                key={item.date.toISOString()}
                className="flex justify-center"
              >
                <button
                  type="button"
                  onClick={() => onDateSelect(item.date)}
                  className="w-9 h-9 flex items-center justify-center rounded-full text-sm transition-all duration-200 cursor-pointer"
                  style={cellStyle}
                  aria-label={`Select ${item.date.toDateString()}`}
                  aria-pressed={isSelected}
                >
                  {item.date.getDate()}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [testDate, setTestDate] = useState(new Date());

  const handleDateInput = (e) => {
    if (!e.target.value) return;
    const [y, m, d] = e.target.value.split("-").map(Number);
    setTestDate(new Date(y, m - 1, d));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4 font-sans text-slate-800">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2 text-slate-900">My Calendar</h1>
        <p className="text-slate-500">Select a date to view</p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 w-full max-w-[350px]">
          <div className="space-y-4">
            <div className="text-center pb-4 border-b border-slate-100">
              <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Selected Date
              </span>
              <div className="text-xl font-bold text-slate-800">
                {testDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Jump to Date
              </label>
              <input
                type="date"
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                value={formatDateForInput(testDate)}
                onChange={handleDateInput}
              />
            </div>
          </div>
        </div>
        <div className="p-4 rounded-2xl transition-all duration-300">
          <Calendar date={testDate} onDateSelect={(d) => setTestDate(d)} />
        </div>
      </div>
    </div>
  );
}
