import { useState, type FormEvent } from 'react';
import { supabase, type Reservation } from '@/lib/supabase';
import { useReveal } from '@/hooks/useReveal';
import { Calendar, Clock, Users, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const timeSlots = [
  '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM',
];

export default function ReservationForm() {
  const { ref, visible } = useReveal();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const today = new Date().toISOString().split('T')[0];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const data: Reservation = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      party_size: parseInt(String(formData.get('party_size') || '2'), 10),
      reservation_date: String(formData.get('reservation_date') || ''),
      reservation_time: String(formData.get('reservation_time') || ''),
      special_requests: String(formData.get('special_requests') || '').trim() || undefined,
    };

    if (!data.name || !data.email || !data.phone || !data.reservation_date || !data.reservation_time) {
      setStatus('error');
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const { error } = await supabase.from('reservations').insert([data]);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong submitting your request. Please try again.');
      return;
    }

    setStatus('success');
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section id="reserve" className="section-padding bg-ocean-950 relative overflow-hidden">
      <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-ocean-500/10 blur-3xl" />
      <div className="absolute -bottom-40 left-0 h-[28rem] w-[28rem] rounded-full bg-coral-500/10 blur-3xl" />
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block opacity-25">
        <img
          src="https://images.pexels.com/photos/14923430/pexels-photo-14923430.jpeg?auto=compress&cs=tinysrgb&w=940"
          alt="Tropical beach scene"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-950 via-ocean-950/70 to-transparent" />
      </div>

      <div className="container-narrow relative z-10">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left text */}
            <div>
              <p className="text-coral-400 font-medium text-sm tracking-[0.2em] uppercase mb-3">Reservations</p>
              <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-5 leading-tight">
                Reserve Your Spot by the Sea
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Whether it's a romantic sunset dinner or a family feast, we'd love to host you.
                Book your table below and we'll confirm your reservation by email.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/65">
                  <Clock size={18} className="text-ocean-500" />
                  <span>Lunch 11:30 AM – 2:30 PM · Dinner 6:00 PM – 10:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-white/65">
                  <Users size={18} className="text-ocean-500" />
                  <span>Parties of up to 12 · Larger groups please call ahead</span>
                </div>
                <div className="flex items-center gap-3 text-white/65">
                  <Calendar size={18} className="text-ocean-500" />
                  <span>Open daily · Last seating 8:00 PM</span>
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/25 p-6 sm:p-8 border border-white/20">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-ocean-400/20 border border-ocean-300/30 flex items-center justify-center mb-5">
                    <CheckCircle size={36} className="text-ocean-600" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-charcoal-900 mb-2">Request Sent!</h3>
                  <p className="text-white/65 mb-6 max-w-sm">
                    Thank you — we've received your reservation request and will email you a confirmation shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-primary !py-2.5 !px-6 text-sm"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="label-field">Full Name *</label>
                      <input id="name" name="name" type="text" required className="input-field" placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="label-field">Phone *</label>
                      <input id="phone" name="phone" type="tel" required className="input-field" placeholder="+94 77 123 4567" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="label-field">Email *</label>
                    <input id="email" name="email" type="email" required className="input-field" placeholder="you@example.com" />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="party_size" className="label-field">Guests</label>
                      <select id="party_size" name="party_size" className="input-field" defaultValue="2">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="reservation_date" className="label-field">Date *</label>
                      <input id="reservation_date" name="reservation_date" type="date" required min={today} className="input-field" />
                    </div>
                    <div>
                      <label htmlFor="reservation_time" className="label-field">Time *</label>
                      <select id="reservation_time" name="reservation_time" required className="input-field" defaultValue="">
                        <option value="" disabled>Select</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="special_requests" className="label-field">Special Requests</label>
                    <textarea
                      id="special_requests"
                      name="special_requests"
                      rows={3}
                      className="input-field resize-none"
                      placeholder="Dietary needs, celebrations, seating preferences..."
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-coral-600 text-sm bg-coral-50 rounded-xl px-4 py-3">
                      <AlertCircle size={16} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending Request...
                      </>
                    ) : (
                      'Request Reservation'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
