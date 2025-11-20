
export enum Specialty {
  General = 'عمومی',
  Cardiology = 'قلب و عروق',
  Dermatology = 'پوست و مو',
  Pediatrics = 'اطفال',
  Neurology = 'مغز و اعصاب',
  Psychiatry = 'روانپزشکی',
  Orthopedics = 'ارتوپدی',
  Ophthalmology = 'چشم پزشکی',
  ENT = 'گوش و حلق و بینی',
  Urology = 'ارولوژی',
  Gynecology = 'زنان و زایمان',
  Dentistry = 'دندانپزشکی',
  Nutrition = 'تغذیه',
  Infectious = 'عفونی',
  Internal = 'داخلی'
}

export interface Review {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  image: string;
  experience: number; // Years
  rating: number;
  price: number;
  availableSlots: string[]; // Simple ISO date strings or time slots
  reviews: Review[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  patientPhone: string;
  patientSymptoms: string;
  date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  aiSummary?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type ViewState = 'home' | 'admin' | 'booking_success' | 'doctor_login' | 'doctor_dashboard';
