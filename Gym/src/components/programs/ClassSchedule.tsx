import React, { useState } from 'react';
import { Calendar, Clock, UserCheck } from 'lucide-react';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

const CLASSES = [
  { day: 'Mon', time: '06:30 AM', title: 'Iron Strength Foundations', coach: 'Vikram Rathore', level: 'All Levels', duration: '60 min' },
  { day: 'Mon', time: '06:30 PM', title: 'Metabolic Fire HIIT', coach: 'Ananya Sharma', level: 'Intermediate', duration: '45 min' },
  { day: 'Tue', time: '07:00 AM', title: 'Functional Turf & Sled', coach: 'Karan Singh', level: 'All Levels', duration: '50 min' },
  { day: 'Tue', time: '07:00 PM', title: 'Upper Body Hypertrophy', coach: 'Rohit Verma', level: 'All Levels', duration: '60 min' },
  { day: 'Wed', time: '06:30 AM', title: 'Barbell Power & Deadlifts', coach: 'Vikram Rathore', level: 'Advanced', duration: '60 min' },
  { day: 'Wed', time: '06:30 PM', title: 'Glute & Core Sculpt', coach: 'Ananya Sharma', level: 'All Levels', duration: '50 min' },
  { day: 'Thu', time: '07:00 AM', title: 'Kettlebell Combat Flow', coach: 'Karan Singh', level: 'Intermediate', duration: '45 min' },
  { day: 'Fri', time: '06:30 PM', title: 'Full-Body Athletic Conditioning', coach: 'Karan Singh', level: 'All Levels', duration: '55 min' },
  { day: 'Sat', time: '08:00 AM', title: 'Weekend Team Bootcamp', coach: 'Vikram & Ananya', level: 'All Levels', duration: '75 min' },
  { day: 'Sun', time: '09:00 AM', title: 'Mobility & Recovery Lab', coach: 'Ananya Sharma', level: 'Beginner Friendly', duration: '45 min' },
];

export const ClassSchedule: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<(typeof DAYS)[number]>('All');

  const visible = selectedDay === 'All' ? CLASSES : CLASSES.filter((c) => c.day === selectedDay);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-400 mb-2">
            <Calendar className="w-3.5 h-3.5" /> Weekly Timetable
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Group Class Schedule</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DAYS.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                selectedDay === d
                  ? 'bg-gold-500 text-black'
                  : 'bg-iron-900 border border-iron-800 text-slate-400 hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((cls, i) => (
          <div key={`${cls.day}-${cls.time}-${i}`} className="rounded-2xl bg-iron-900/60 border border-iron-800 p-5 hover:border-gold-500/40 transition-colors space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="px-2.5 py-1 rounded-md bg-gold-500/15 text-gold-400 font-extrabold uppercase">{cls.day}</span>
              <span className="flex items-center gap-1 text-slate-300 font-semibold"><Clock className="w-3.5 h-3.5 text-gold-400" /> {cls.time} • {cls.duration}</span>
            </div>
            <h4 className="text-base font-bold text-white">{cls.title}</h4>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-iron-800">
              <span className="flex items-center gap-1.5"><UserCheck className="w-3.5 h-3.5 text-gold-400" /> {cls.coach}</span>
              <span className="px-2 py-0.5 rounded bg-iron-950 border border-iron-750 text-[10px] font-bold text-slate-300">{cls.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
