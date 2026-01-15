import { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { X, Calendar as CalendarIcon } from 'lucide-react';
import api from '../utils/api';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const Choir = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Mock Events
  const mockEvents = [
    {
        title: 'Choir Practice',
        start: new Date(new Date().setHours(18, 0, 0)),
        end: new Date(new Date().setHours(20, 0, 0)),
        desc: 'Preparations for Sunday Service. Songs: Amazing Grace, 10,000 Reasons.'
    },
    {
        title: 'Sunday Service',
        start: new Date(new Date().setDate(new Date().getDate() + (7 - new Date().getDay()))), // Next Sunday
        end: new Date(new Date().setDate(new Date().getDate() + (7 - new Date().getDay()))),
        desc: 'Main Service Ministry. Call time: 8:30 AM.'
    }
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events');
        // Convert string dates back to Date objects for Calendar
        const parsedEvents = res.data.map(event => ({
            ...event,
            start: new Date(event.date), // Assuming backend returns date as start
            end: new Date(new Date(event.date).getTime() + 60 * 60 * 1000), // Mocking 1 hour duration
            title: event.title,
            desc: event.description || event.category
        }));
        setEvents(parsedEvents);
      } catch (err) {
        console.error("Failed to fetch events", err);
        setEvents(mockEvents); // Fallback
      }
    };
    fetchEvents();
  }, []);

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-neutral-light">
      <div className="container-boxed">
        <div className="text-center mb-12">
             <h1 className="text-5xl font-black uppercase text-secondary mb-6">Choir Schedule</h1>
             <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
        
        <div className="bg-white p-8 shadow-xl border-t-8 border-primary h-[700px]">
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: '100%', fontFamily: 'Montserrat, sans-serif' }}
            onSelectEvent={handleSelectEvent}
            views={['month', 'week', 'agenda']}
            eventPropGetter={(event) => ({
                style: {
                    backgroundColor: '#4393D6',
                    border: 'none',
                    borderRadius: '0px',
                    color: 'white',
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    fontSize: '0.8rem'
                }
            })}
          />
        </div>
      </div>

      {/* Event Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setSelectedEvent(null)}>
          <div className="bg-white shadow-2xl max-w-md w-full p-8 relative animate-in zoom-in-95 duration-200 border-t-8 border-accent" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 text-gray-300 hover:text-gray-500 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-neutral-light rounded-full text-primary">
                    <CalendarIcon className="w-6 h-6" />
                </div>
                <div>
                     <h2 className="text-2xl font-black uppercase text-secondary leading-tight">{selectedEvent.title}</h2>
                </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-widest">Time</span>
                <p className="text-gray-700 font-medium text-lg mt-1">
                  {format(selectedEvent.start, 'PPP')}
                  <br/>
                  <span className="text-gray-500 text-base font-normal">
                    {format(selectedEvent.start, 'p')} - {format(selectedEvent.end, 'p')}
                  </span>
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-widest">Details</span>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-lg mt-2 leading-relaxed border border-gray-100">{selectedEvent.desc}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Choir;
