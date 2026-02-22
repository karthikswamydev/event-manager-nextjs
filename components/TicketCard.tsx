"use client";

import { motion } from "framer-motion";
import { Event } from "@prisma/client";

interface TicketCardProps {
  event: Event;
  ticketCount: number;
  registrationDate: Date;
  confirmationId: string;
}

const typeColors = {
  CONFERENCE: { 
    bg: "from-blue-600 to-blue-700", 
    text: "text-blue-600", 
    light: "bg-blue-50",
    glow: "shadow-blue-200" 
  },
  MUSIC_FESTIVAL: { 
    bg: "from-purple-600 to-purple-700", 
    text: "text-purple-600", 
    light: "bg-purple-50",
    glow: "shadow-purple-200" 
  },
  BOOK_FAIR: { 
    bg: "from-amber-500 to-amber-600", 
    text: "text-amber-600", 
    light: "bg-amber-50",
    glow: "shadow-amber-200" 
  },
  EXHIBITION: { 
    bg: "from-teal-500 to-teal-600", 
    text: "text-teal-600", 
    light: "bg-teal-50",
    glow: "shadow-teal-200" 
  },
  SPORTS: { 
    bg: "from-emerald-600 to-emerald-700", 
    text: "text-emerald-600", 
    light: "bg-emerald-50",
    glow: "shadow-emerald-200" 
  },
  COMMUNITY: { 
    bg: "from-rose-500 to-rose-600", 
    text: "text-rose-600", 
    light: "bg-rose-50",
    glow: "shadow-rose-200" 
  },
};

export default function TicketCard({
  event,
  ticketCount,
  registrationDate,
  confirmationId,
}: TicketCardProps) {
  const eventDate = new Date(event.date);
  const isPast = eventDate < new Date();
  const colors = typeColors[event.type as keyof typeof typeColors] || typeColors.CONFERENCE;

  // Mock QR data URL - in a real app, use a library like `qrcode.react`
  const qrPlaceholder = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${confirmationId}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-[450px] mx-auto group perspective-1000"
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-gray-100 transition-all duration-500"
      >
        
        {/* Top Section: Event Brand */}
        <div className={`bg-gradient-to-br ${colors.bg} p-6 pb-8`}>
          <div className="flex justify-between items-start mb-6">
            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-white/30">
              {event.type.replace("_", " ")}
            </span>
            <div className={`h-2 w-2 rounded-full animate-pulse ${isPast ? 'bg-gray-400' : 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]'}`} />
          </div>
          
          <h3 className="text-2xl font-light text-white leading-tight mb-1 drop-shadow-sm">
            {event.title}
          </h3>
          <p className="text-white/80 text-xs font-medium flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
            {event.location}
          </p>
        </div>

        {/* Main Ticket Body */}
        <div className="relative bg-white px-6 py-6 -mt-4 rounded-t-[2rem]">
          <div className="flex justify-between items-center mb-8">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Date</p>
                <p className="text-sm font-black text-gray-800 uppercase">
                  {eventDate.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Time</p>
                <p className="text-sm font-black text-gray-800">
                  {eventDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>

            {/* QR Code Container */}
            <div className="relative p-2 bg-gray-50 rounded-2xl border border-gray-100 group-hover:border-blue-200 transition-colors">
              <img 
                src={qrPlaceholder} 
                alt="Ticket QR" 
                className="w-20 h-20 mix-multiply opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/10 rounded-2xl pointer-events-none"></div>
            </div>
          </div>

          {/* Details Row */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-dashed border-gray-200">
            <div className="text-center border-r border-gray-100">
              <p className="text-[9px] font-bold text-gray-400 uppercase mb-1">Admits</p>
              <p className="text-lg font-light text-gray-900">{ticketCount}</p>
            </div>
            <div className="text-center border-r border-gray-100">
              <p className="text-[9px] font-bold text-gray-400 uppercase mb-1">Gate</p>
              <p className="text-lg font-light text-gray-900">A1</p>
            </div>
            <div className="text-center">
              <p className="text-[9px] font-bold text-gray-400 uppercase mb-1">Status</p>
              <p className="text-lg font-light text-green-500">Confirmed</p>
            </div>
          </div>
        </div>

        {/* Perforation Line */}
        <div className="relative h-4 bg-white flex items-center overflow-hidden">
          <div className="absolute -left-3 w-6 h-6 bg-gray-100 rounded-full shadow-inner"></div>
          <div className="w-full border-t-[3px] border-dotted border-gray-200 mx-4"></div>
          <div className="absolute -right-3 w-6 h-6 bg-gray-100 rounded-full shadow-inner"></div>
        </div>

        {/* Footer Actions */}
        <div className="bg-white p-6 pt-2 flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <span className="text-[10px] font-mono font-bold text-gray-400">REF: {confirmationId.toUpperCase()}</span>
            <span className="text-[10px] font-bold text-gray-400">BOOKED ON {new Date(registrationDate).toLocaleDateString()}</span>
          </div>
          
          <div className="flex gap-2">
            <button className="flex-1 bg-gray-900 hover:bg-black text-white text-xs font-bold py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-gray-200">
              View Receipt
            </button>
            <button className={`p-3 border-2 ${colors.text} ${colors.light} rounded-xl hover:scale-105 transition-transform active:scale-90`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}