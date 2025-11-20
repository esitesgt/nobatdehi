
import React, { useState, useEffect } from 'react';
import { Doctor, Specialty, Appointment, ViewState, Review } from './types';
import { DoctorCard } from './components/DoctorCard';
import { SymptomChecker } from './components/SymptomChecker';
import { AdminPanel } from './components/AdminPanel';
import { DoctorDashboard } from './components/DoctorDashboard';
import { DoctorProfile } from './components/DoctorProfile';
import { LayoutDashboard, Stethoscope, User, X, Check, UserCog, LogOut } from 'lucide-react';
import { apiService } from './services/apiService';

// --- Mock Data Constants ---
const MOCK_DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'دکتر سارا احمدی',
    specialty: Specialty.Cardiology,
    image: 'https://picsum.photos/id/64/400/400',
    experience: 12,
    rating: 4.8,
    price: 250000,
    availableSlots: ['10:00', '11:00', '16:00'],
    reviews: [
      { id: 'r1', patientName: 'علی رضایی', rating: 5, comment: 'بسیار با حوصله و دقیق بودند.', date: '2023-10-15' },
      { id: 'r2', patientName: 'مریم کاویانی', rating: 4, comment: 'کمی معطلی داشت ولی تشخیص عالی بود.', date: '2023-11-02' }
    ]
  },
  {
    id: '2',
    name: 'دکتر رضا کاظمی',
    specialty: Specialty.General,
    image: 'https://picsum.photos/id/91/400/400',
    experience: 8,
    rating: 4.5,
    price: 150000,
    availableSlots: ['09:00', '09:30', '12:00'],
    reviews: []
  },
  {
    id: '3',
    name: 'دکتر مریم رضایی',
    specialty: Specialty.Dermatology,
    image: 'https://picsum.photos/id/338/400/400',
    experience: 15,
    rating: 4.9,
    price: 300000,
    availableSlots: ['14:00', '15:00'],
    reviews: [
      { id: 'r3', patientName: 'سحر نوری', rating: 5, comment: 'برای درمان جوش مراجعه کردم و نتیجه گرفتم.', date: '2023-09-20' }
    ]
  },
  {
    id: '4',
    name: 'دکتر علی محمدی',
    specialty: Specialty.Orthopedics,
    image: 'https://picsum.photos/id/1005/400/400',
    experience: 20,
    rating: 4.7,
    price: 280000,
    availableSlots: ['11:30', '17:00'],
    reviews: []
  },
  {
    id: '5',
    name: 'دکتر زهرا نوری',
    specialty: Specialty.Pediatrics,
    image: 'https://picsum.photos/id/823/400/400',
    experience: 10,
    rating: 4.9,
    price: 200000,
    availableSlots: ['08:00', '08:30', '09:00'],
    reviews: []
  },
  {
    id: '6',
    name: 'دکتر امیر حسینی',
    specialty: Specialty.Neurology,
    image: 'https://picsum.photos/id/1062/400/400',
    experience: 18,
    rating: 4.8,
    price: 350000,
    availableSlots: ['18:00', '18:30'],
    reviews: []
  },
  {
    id: '7',
    name: 'دکتر الهام شریفی',
    specialty: Specialty.Ophthalmology,
    image: 'https://picsum.photos/id/65/400/400',
    experience: 14,
    rating: 4.9,
    price: 220000,
    availableSlots: ['10:30', '11:00'],
    reviews: []
  },
  {
    id: '8',
    name: 'دکتر کامران دلیری',
    specialty: Specialty.Dentistry,
    image: 'https://picsum.photos/id/669/400/400',
    experience: 6,
    rating: 4.6,
    price: 400000,
    availableSlots: ['15:00', '16:00'],
    reviews: []
  },
  {
    id: '9',
    name: 'دکتر مینا کریمی',
    specialty: Specialty.Nutrition,
    image: 'https://picsum.photos/id/836/400/400',
    experience: 9,
    rating: 4.7,
    price: 180000,
    availableSlots: ['09:00', '10:00'],
    reviews: []
  },
  {
    id: '10',
    name: 'دکتر سعید رحمانی',
    specialty: Specialty.ENT,
    image: 'https://picsum.photos/id/349/400/400',
    experience: 16,
    rating: 4.8,
    price: 260000,
    availableSlots: ['17:00', '17:30'],
    reviews: []
  },
  {
    id: '11',
    name: 'دکتر لیلا عزیزی',
    specialty: Specialty.Gynecology,
    image: 'https://picsum.photos/id/433/400/400',
    experience: 13,
    rating: 4.9,
    price: 290000,
    availableSlots: ['11:00', '12:30'],
    reviews: []
  },
  {
    id: '12',
    name: 'دکتر حمیدرضا اکبری',
    specialty: Specialty.Urology,
    image: 'https://picsum.photos/id/534/400/400',
    experience: 19,
    rating: 4.7,
    price: 320000,
    availableSlots: ['14:30', '16:00'],
    reviews: []
  },
  {
    id: '13',
    name: 'دکتر نگار پناهی',
    specialty: Specialty.Internal,
    image: 'https://picsum.photos/id/237/400/400',
    experience: 11,
    rating: 4.6,
    price: 210000,
    availableSlots: ['08:30', '10:30'],
    reviews: []
  },
  {
    id: '14',
    name: 'دکتر فرشید موسوی',
    specialty: Specialty.Infectious,
    image: 'https://picsum.photos/id/660/400/400',
    experience: 22,
    rating: 4.9,
    price: 270000,
    availableSlots: ['13:00', '15:30'],
    reviews: []
  }
];

// --- Modal Component (Internal for simplicity) ---
const BookingModal = ({ doctor, onClose, onConfirm }: { doctor: Doctor, onClose: () => void, onConfirm: (data: any) => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', phone: '', symptoms: '', time: '' });

  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.time) return;
    onConfirm(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
          <h3 className="font-bold">نوبت دهی: {doctor.name}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        
        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-4">
              <p className="font-medium text-gray-700">انتخاب زمان:</p>
              <div className="grid grid-cols-3 gap-2">
                {doctor.availableSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => setFormData({...formData, time})}
                    className={`py-2 rounded-lg border transition-all ${formData.time === time ? 'bg-indigo-100 border-indigo-500 text-indigo-700' : 'border-gray-200 hover:border-indigo-300'}`}
                  >
                    {time}
                  </button>
                ))}
              </div>
              <button 
                disabled={!formData.time}
                onClick={() => setStep(2)}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl mt-4 disabled:opacity-50 hover:bg-indigo-700 transition-colors"
              >
                ادامه
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">نام و نام خانوادگی</label>
                <input 
                  type="text" 
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">شماره تماس</label>
                <input 
                  type="tel" 
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">علائم (اختیاری)</label>
                <textarea 
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none h-20"
                  value={formData.symptoms}
                  onChange={e => setFormData({...formData, symptoms: e.target.value})}
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="flex-1 border py-3 rounded-xl text-gray-600 hover:bg-gray-50">بازگشت</button>
                <button onClick={handleSubmit} className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 shadow-lg shadow-green-200">تایید نهایی</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [activeSpecialty, setActiveSpecialty] = useState<Specialty | 'All'>('All');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [viewingDoctor, setViewingDoctor] = useState<Doctor | null>(null);
  
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [currentDoctorId, setCurrentDoctorId] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [doctorsData, appointmentsData] = await Promise.all([
          apiService.getDoctors(),
          apiService.getAppointments()
        ]);
        setDoctors(doctorsData);
        setAppointments(appointmentsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredDoctors = doctors.filter(doc => 
    activeSpecialty === 'All' ? true : doc.specialty === activeSpecialty
  );

  const handleBookAppointment = async (data: { name: string; phone: string; symptoms: string; time: string }) => {
    if (!selectedDoctor) return;

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      doctorId: selectedDoctor.id,
      patientName: data.name,
      patientPhone: data.phone,
      patientSymptoms: data.symptoms,
      date: data.time,
      status: 'pending'
    };

    try {
      await apiService.createAppointment(newAppointment);
      setAppointments(prev => [newAppointment, ...prev]);
      setSelectedDoctor(null);
      setViewingDoctor(null);
      setView('booking_success');
    } catch (error) {
      console.error('Failed to create appointment:', error);
    }
  };

  const handleStatusChange = async (id: string, status: 'confirmed' | 'cancelled') => {
    try {
      await apiService.updateAppointmentStatus(id, status);
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    } catch (error) {
      console.error('Failed to update appointment:', error);
    }
  };

  const handleUpdateDoctorSchedule = async (doctorId: string, newSlots: string[]) => {
    try {
      await apiService.updateDoctorSchedule(doctorId, newSlots);
      setDoctors(prev => prev.map(doc => 
        doc.id === doctorId ? { ...doc, availableSlots: newSlots } : doc
      ));
    } catch (error) {
      console.error('Failed to update schedule:', error);
    }
  };

  const handleAddReview = async (doctorId: string, reviewData: Omit<Review, 'id' | 'date'>) => {
    try {
      const newReview: Review = {
        ...reviewData,
        id: Date.now().toString(),
        date: new Date().toISOString()
      };
      await apiService.addReview({ ...newReview, doctorId });
      
      const updatedDoctors = await apiService.getDoctors();
      setDoctors(updatedDoctors);
    } catch (error) {
      console.error('Failed to add review:', error);
    }
  };

  const currentDoctorData = doctors.find(d => d.id === currentDoctorId);
  const currentViewingDoctor = doctors.find(d => d.id === viewingDoctor?.id); // Ensure we have latest data for modal

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-white p-6 flex flex-col justify-between shadow-2xl z-20 sticky md:fixed top-0 h-auto md:h-screen">
        <div>
          <div className="flex items-center gap-3 mb-10 text-teal-400">
            <Stethoscope className="w-8 h-8" />
            <h1 className="text-2xl font-black tracking-tighter">نوبت‌دهی پلاس</h1>
          </div>
          
          <nav className="space-y-2">
            <button 
              onClick={() => setView('home')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${view === 'home' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <User className="w-5 h-5" />
              <span>پنل بیمار</span>
            </button>
            <button 
              onClick={() => setView('doctor_login')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${view === 'doctor_login' || view === 'doctor_dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <UserCog className="w-5 h-5" />
              <span>پنل پزشکان</span>
            </button>
            <button 
              onClick={() => setView('admin')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${view === 'admin' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>مدیریت کلینیک</span>
            </button>
          </nav>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl mt-8 md:mt-0">
          <p className="text-xs text-slate-400 mb-2">وضعیت سیستم</p>
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            آنلاین و آماده خدمت
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:mr-64 h-full min-h-screen overflow-y-auto bg-gray-50 p-4 md:p-8">
        {view === 'home' && (
          <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            {/* Hero & AI Section */}
            <header className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">سلامت شما، اولویت ماست</h2>
              <p className="text-slate-500">بهترین پزشکان متخصص را پیدا کنید و آنلاین نوبت بگیرید.</p>
            </header>

            <SymptomChecker onSpecialtyFound={(spec) => setActiveSpecialty(spec)} />

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
              <button 
                onClick={() => setActiveSpecialty('All')}
                className={`px-5 py-2 rounded-full whitespace-nowrap transition-all border ${activeSpecialty === 'All' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-gray-200 hover:border-slate-300'}`}
              >
                همه تخصص‌ها
              </button>
              {Object.values(Specialty).map(spec => (
                <button 
                  key={spec}
                  onClick={() => setActiveSpecialty(spec)}
                  className={`px-5 py-2 rounded-full whitespace-nowrap transition-all border ${activeSpecialty === spec ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200' : 'bg-white text-slate-600 border-gray-200 hover:border-blue-300'}`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {/* Doctor Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map(doc => (
                <DoctorCard 
                  key={doc.id} 
                  doctor={doc} 
                  onBook={setSelectedDoctor} 
                  onViewProfile={setViewingDoctor}
                />
              ))}
            </div>
            
            {filteredDoctors.length === 0 && (
              <div className="text-center py-20 opacity-50">
                <p>پزشکی با این تخصص یافت نشد.</p>
              </div>
            )}
          </div>
        )}

        {view === 'admin' && (
          <div className="max-w-6xl mx-auto">
            <AdminPanel appointments={appointments} onStatusChange={handleStatusChange} />
          </div>
        )}

        {view === 'doctor_login' && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-slate-800 mb-4">ورود به پنل پزشکان</h2>
              <p className="text-slate-500">پزشک محترم، لطفا برای ورود به داشبورد مدیریتی، حساب خود را انتخاب کنید.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {doctors.map(doc => (
                <button 
                  key={doc.id}
                  onClick={() => {
                    setCurrentDoctorId(doc.id);
                    setView('doctor_dashboard');
                  }}
                  className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-blue-500 hover:shadow-xl hover:scale-105 transition-all flex flex-col items-center text-center group"
                >
                  <img src={doc.image} alt={doc.name} className="w-24 h-24 rounded-full object-cover mb-4 group-hover:ring-4 ring-blue-100 transition-all" />
                  <h3 className="font-bold text-gray-800 mb-1">{doc.name}</h3>
                  <p className="text-sm text-blue-600">{doc.specialty}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'doctor_dashboard' && currentDoctorData && (
          <div className="max-w-6xl mx-auto">
            <DoctorDashboard 
              doctor={currentDoctorData}
              appointments={appointments}
              onUpdateSchedule={handleUpdateDoctorSchedule}
              onStatusChange={handleStatusChange}
              onLogout={() => {
                setCurrentDoctorId(null);
                setView('doctor_login');
              }}
            />
          </div>
        )}

        {view === 'booking_success' && (
          <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Check className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">نوبت شما با موفقیت ثبت شد!</h2>
            <p className="text-slate-500 max-w-md mx-auto mb-8">
              درخواست شما برای پزشک ارسال شد. به زودی پیامک تایید را دریافت خواهید کرد. می‌توانید وضعیت نوبت را از پنل پیگیری کنید.
            </p>
            <button 
              onClick={() => setView('home')}
              className="bg-slate-900 text-white px-8 py-3 rounded-xl hover:bg-slate-800 transition-colors"
            >
              بازگشت به صفحه اصلی
            </button>
          </div>
        )}
      </main>

      {/* Modal Layer */}
      {selectedDoctor && (
        <BookingModal 
          doctor={selectedDoctor} 
          onClose={() => setSelectedDoctor(null)} 
          onConfirm={handleBookAppointment} 
        />
      )}
      
      {viewingDoctor && currentViewingDoctor && (
        <DoctorProfile 
          doctor={currentViewingDoctor}
          onClose={() => setViewingDoctor(null)}
          onBook={(d) => {
            setViewingDoctor(null);
            setSelectedDoctor(d);
          }}
          onAddReview={handleAddReview}
        />
      )}
    </div>
  );
}
