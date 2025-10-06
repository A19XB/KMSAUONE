import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Calendar,
  BookOpen, 
  ExternalLink, 
  MessageCircle,
  Mail,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Users,
  FileText,
  Clock,
  MapPin,
  ChevronDown,
  ChevronUp,
  Home,
  Bell,
  Menu,
  X,
  AlertTriangle,
  CheckCircle,
  Info
} from 'lucide-react';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useLocalization } from './hooks/useLocalization';
import { formatDate, formatTime } from './utils/formatters';

interface FileItem {
  id: number;
  name: string;
  url: string;
  description?: string;
  date?: string;
  time?: string;
  location?: string;
  type?: 'lecture' | 'exam' | 'workshop' | 'seminar';
}

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'exam' | 'event' | 'announcement' | 'reminder';
  priority: 'high' | 'medium' | 'low';
  date: string;
  isRead: boolean;
  relatedEventId?: number;
}
interface MedicalSection {
  id: number;
  title: string;
  description: string;
  color: string;
  year: number;
}

interface Subject {
  name: string;
  description: string;
  credits: number;
  weeks?: number;
}

interface Semester {
  name: string;
  subjects: Subject[];
}

const subjectsByYear: Record<number, Semester[]> = {
  1: [
    {
      name: 'First Semester',
      subjects: [
        { name: 'Foundation Block', description: 'Basic medical sciences foundation', credits: 4, weeks: 6 },
        { name: 'Cardiopulmonary Block', description: 'Heart and lung systems', credits: 4, weeks: 7 },
        { name: 'Renal Block', description: 'Kidney and urinary system', credits: 3, weeks: 5 },
        { name: 'Molecular Medicine I', description: 'Biochemistry & Cell Biology', credits: 3 },
        { name: 'Primary Healthcare, Rural Health and Prevention', description: 'Community health and prevention', credits: 2 },
        { name: 'University Writing', description: 'Academic writing skills', credits: 3 }
      ]
    },
    {
      name: 'Second Semester',
      subjects: [
        { name: 'Gastrointestinal Block', description: 'Digestive system anatomy, physiology and pathology', credits: 3, weeks: 5 },
        { name: 'Endocrine and Reproductive Block', description: 'Hormonal systems and reproductive health', credits: 3, weeks: 6 },
        { name: 'MSK Block', description: 'Musculoskeletal system structure and function', credits: 4, weeks: 7 },
        { name: 'Genetics', description: 'Heredity and genetic principles in medicine', credits: 2 },
        { name: 'Molecular Medicine II', description: 'Advanced biochemistry & cell biology', credits: 3 },
        { name: 'Communication Skills', description: 'Professional communication in healthcare', credits: 2 },
        { name: 'Introduction to Research', description: 'Research methodology and principles', credits: 3 },
        { name: 'Qualitative Research in Health Sciences', description: 'Qualitative research methods in healthcare', credits: 3 },
        { name: 'Communication for Health Sciences', description: 'Specialized communication in health sciences', credits: 3 }
      ]
    }
  ],
  2: [
    {
      name: 'First Semester',
      subjects: [
        { name: 'Arabic Language I', description: 'Introduction to Arabic language fundamentals', credits: 2 },
        { name: 'Islamic Studies I', description: 'Basic principles and teachings of Islam', credits: 2 },
        { name: 'Basics of Biostatistics and Epidemiology', description: 'Statistical methods and disease patterns in populations', credits: 2 },
        { name: 'Professional Skills I', description: 'Introduction to clinical skills and patient interaction', credits: 2 },
        { name: 'MSK & Integumentary Block', description: 'Musculoskeletal system and skin anatomy, physiology and pathology', credits: 3, weeks: 6 },
        { name: 'Pathogenesis of Diseases', description: 'Mechanisms of disease development and progression', credits: 6, weeks: 11 }
      ]
    },
    {
      name: 'Second Semester',
      subjects: [
        { name: 'Neuroscience Block', description: 'Comprehensive study of the nervous system structure and function', credits: 6, weeks: 11 },
        { name: 'Head & Neck & Special Senses Block', description: 'Anatomy and physiology of head, neck, and sensory organs', credits: 3, weeks: 5 },
        { name: 'Behavior Science', description: 'Human behavior in health and illness contexts', credits: 2 },
        { name: 'Professional Skills II', description: 'Advanced clinical skills integrated with clinical sessions', credits: 2 },
        { name: 'Arabic Language II', description: 'Advanced Arabic language skills and medical terminology', credits: 2 },
        { name: 'Islamic Medical Jurisprudence', description: 'Islamic principles and ethics in medical practice', credits: 2 }
      ]
    }
  ],
  3: [
    {
      name: 'First Semester',
      subjects: [
        { name: 'Cardiopulmonary Block', description: 'Heart and lung systems anatomy, physiology and pathology', credits: 4, weeks: 6 },
        { name: 'Renal Block', description: 'Kidney and urinary system structure and function', credits: 2, weeks: 4 },
        { name: 'Hematology & Oncology', description: 'Blood disorders and cancer medicine', credits: 2, weeks: 4 },
        { name: 'Comprehensive Community Health', description: 'Public health and community medicine principles', credits: 3, weeks: 4 },
        { name: 'Evidence Based Medicine', description: 'Critical appraisal and application of medical evidence', credits: 2 },
        { name: 'Professional Skills III', description: 'Advanced clinical skills integrated with clinical sessions', credits: 2 },
        { name: 'Medical Informatics & Quality Care', description: 'Healthcare information systems and quality improvement', credits: 2 }
      ]
    },
    {
      name: 'Second Semester',
      subjects: [
        { name: 'Gastrointestinal Block', description: 'Digestive system anatomy, physiology and pathology', credits: 4, weeks: 6 },
        { name: 'Endocrine and Reproductive Block', description: 'Hormonal systems and reproductive health', credits: 3, weeks: 6 },
        { name: 'Multisystem & Infectious Diseases Block', description: 'Complex medical conditions and infectious disease management', credits: 3, weeks: 5 },
        { name: 'Professional Skills IV', description: 'Advanced clinical skills integrated with clinical sessions', credits: 2 },
        { name: 'Family Medicine', description: 'Primary care and family-centered healthcare', credits: 2 },
        { name: 'Nutrition', description: 'Clinical nutrition and dietary management', credits: 2 },
        { name: 'Forensic Medicine & Toxicology', description: 'Legal aspects of medicine and toxicological principles', credits: 2 }
      ]
    }
  ],
  4: [
    {
      name: 'Clinical Year',
      subjects: [
        { name: 'Internal Medicine', description: 'Comprehensive study of adult diseases and their management', credits: 9, weeks: 9 },
        { name: 'Pediatrics', description: 'Medical care of infants, children, and adolescents', credits: 9, weeks: 9 },
        { name: 'Radiology', description: 'Medical imaging and diagnostic techniques', credits: 2 },
        { name: 'Surgery', description: 'Surgical procedures and operative techniques', credits: 9, weeks: 9 },
        { name: 'Obstetrics & Gynecology', description: 'Women\'s reproductive health and childbirth', credits: 9, weeks: 9 },
        { name: 'Biomedical Ethics', description: 'Ethical principles and decision-making in healthcare', credits: 2 }
      ]
    }
  ],
  5: [
    {
      name: 'Advanced Clinical Year',
      subjects: [
        { name: 'Subspecialty Medicine', description: 'Advanced internal medicine specializations', credits: 9, weeks: 9 },
        { name: 'Integrated Neurosciences', description: 'Neurology, pediatric neurology, neurosurgery, and psychiatry', credits: 9, weeks: 9 },
        { name: 'Subspecialty Surgery', description: 'ENT, ophthalmology, and orthopedics', credits: 9, weeks: 9 },
        { name: 'Ambulatory Care', description: 'Family medicine, emergency medicine, and anesthesia', credits: 9, weeks: 9 },
        { name: 'Health Economics and Healthcare Management', description: 'Healthcare systems, economics, and management principles', credits: 2 }
      ]
    }
  ]
};

function App() {
  const { t, currentLocale, isCurrentRTL, textDirection } = useLocalization();
  const [activeTab, setActiveTab] = useState<'events' | 'subjects' | 'calendar' | 'connect'>('events');
  const [selectedYear, setSelectedYear] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(false);
  
  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setActiveTab('events');
            break;
          case '2':
            e.preventDefault();
            setActiveTab('subjects');
            break;
          case '3':
            e.preventDefault();
            setActiveTab('calendar');
            break;
          case '4':
            e.preventDefault();
            setActiveTab('connect');
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  // Initialize notifications and check for exam alerts
  useEffect(() => {
    const generateNotifications = () => {
      const today = new Date();
      const notifications: Notification[] = [];
      
      // Check for upcoming exams in the next 7 days
      files.forEach((event) => {
        if (event.type === 'exam' && event.date) {
          const eventDate = new Date(event.date);
          const daysDiff = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
          
          if (daysDiff >= 0 && daysDiff <= 7) {
            let priority: 'high' | 'medium' | 'low' = 'medium';
            let message = '';
            
            if (daysDiff === 0) {
              priority = 'high';
              message = `${event.name} is today at ${event.time} in ${event.location}`;
            } else if (daysDiff === 1) {
              priority = 'high';
              message = `${event.name} is tomorrow at ${event.time} in ${event.location}`;
            } else if (daysDiff <= 3) {
              priority = 'medium';
              message = `${event.name} is in ${daysDiff} days at ${event.time} in ${event.location}`;
            } else {
              priority = 'low';
              message = `${event.name} is coming up in ${daysDiff} days`;
            }
            
            notifications.push({
              id: event.id + 1000,
              title: `Exam Alert: ${event.name}`,
              message,
              type: 'exam',
              priority,
              date: today.toISOString(),
              isRead: false,
              relatedEventId: event.id
            });
          }
        }
      });
      
      // Add general announcements
      notifications.push({
        id: 1,
        title: 'Welcome to KMSAU Platform',
        message: 'Stay updated with all your medical studies, events, and connect with fellow students.',
        type: 'announcement',
        priority: 'medium',
        date: today.toISOString(),
        isRead: false
      });
      
      // Add study reminders
      notifications.push({
        id: 2,
        title: 'Study Reminder',
        message: 'Don\'t forget to review your anatomy notes for the upcoming midterm exam.',
        type: 'reminder',
        priority: 'medium',
        date: today.toISOString(),
        isRead: false
      });
      
      setNotifications(notifications);
      setHasUnreadNotifications(notifications.some(n => !n.isRead));
    };
    
    generateNotifications();
  }, []);
  
  const files: FileItem[] = [
    { 
      id: 1, 
      name: "Welcome Gathering Orientation 2025", 
      url: "https://www.instagram.com/share/BBYqzMRDzO", 
      description: "Join us for the official welcome gathering and orientation for new and returning students",
      date: "2025-08-23",
      time: "01:00 PM",
      location: "AL FAISAL UNIVERSITY ( BG.68 )",
      type: "seminar"
    },
    { 
      id: 2, 
      name: "Saudi Pilates Collective - Exclusive Community Event", 
      url: "https://www.instagram.com/share/BAWTGvGjrO", 
      description: "Join us for an exclusive Pilates community event with Saudi Pilates Collective",
      date: "2025-10-10",
      time: "10:00 AM",
      location: "Sima Space, MMQ7+5WW, Al Mathar Ash Shamali, Riyadh 12314, Saudi Arabia",
      type: "workshop"
    }
  ];

  const navigationItems = [
    { 
      key: 'events', 
      label: t('navigation.events'), 
      icon: CalendarDays, 
      description: t('events.subtitle'),
      shortcut: 'Alt+1'
    },
    { 
      key: 'subjects', 
      label: t('navigation.subjects'), 
      icon: BookOpen, 
      description: t('subjects.subtitle'),
      shortcut: 'Alt+2'
    },
    { 
      key: 'calendar', 
      label: t('navigation.calendar'), 
      icon: Calendar, 
      description: t('calendar.subtitle'),
      shortcut: 'Alt+3'
    },
    { 
      key: 'connect', 
      label: t('navigation.connect'), 
      icon: Users, 
      description: t('connect.subtitle'),
      shortcut: 'Alt+4'
    }
  ];

  const getEventTypeColor = (type?: string) => {
    switch (type) {
      case 'exam': return 'from-red-500 to-red-600';
      case 'workshop': return 'from-blue-500 to-blue-600';
      case 'seminar': return 'from-green-500 to-green-600';
      default: return 'from-purple-500 to-purple-600';
    }
  };

  const getEventTypeIcon = (type?: string) => {
    switch (type) {
      case 'exam': return '📝';
      case 'workshop': return '🔬';
      case 'seminar': return '🎓';
      default: return '📚';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'exam': return AlertTriangle;
      case 'event': return CalendarDays;
      case 'announcement': return Info;
      case 'reminder': return Bell;
      default: return Info;
    }
  };

  const getNotificationColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'from-red-500 to-red-600';
      case 'medium': return 'from-yellow-500 to-yellow-600';
      case 'low': return 'from-blue-500 to-blue-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const markNotificationAsRead = (notificationId: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
    setHasUnreadNotifications(notifications.some(n => !n.isRead && n.id !== notificationId));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setHasUnreadNotifications(false);
  };
  const filteredSemesters = subjectsByYear[selectedYear as keyof typeof subjectsByYear] || [];

  // Calendar functions
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];
    
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10"></div>);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = new Date().getDate() === day && 
                     new Date().getMonth() === currentMonth.getMonth() && 
                     new Date().getFullYear() === currentMonth.getFullYear();
      
      days.push(
        <div
          key={day}
          className={`h-10 flex items-center justify-center rounded-lg cursor-pointer transition-all duration-300 ${
            isToday 
              ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white font-bold shadow-lg' 
              : 'hover:bg-purple-600/20 hover:text-purple-200 text-slate-300'
          }`}
        >
          {day}
        </div>
      );
    }
    
    return days;
  };

  // Breadcrumb component
  const Breadcrumb = () => (
    <div className="flex items-center space-x-2 text-sm text-slate-400 mb-6">
      <Home size={16} />
      <span>/</span>
      <span className="text-purple-300 font-medium capitalize">{activeTab}</span>
      {activeTab === 'subjects' && (
        <>
          <span>/</span>
          <span className="text-white">Year {selectedYear}</span>
        </>
      )}
    </div>
  );

  // Quick Actions Bar
  const QuickActions = () => (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 md:hidden">
      <button
        onClick={() => setActiveTab('events')}
        className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
        aria-label="Quick access to events"
      >
        <Bell size={20} />
      </button>
      <button
        onClick={() => setActiveTab('connect')}
        className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
        aria-label="Quick access to WhatsApp"
      >
        <MessageCircle size={20} />
      </button>
    </div>
  );

  // Notifications Panel
  const NotificationsPanel = () => (
    <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 z-50 transform transition-transform duration-300 ${
      showNotifications ? 'translate-x-0' : 'translate-x-full'
    }`}>
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">Notifications</h3>
          <div className="flex items-center space-x-2">
            {hasUnreadNotifications && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-purple-400 hover:text-purple-300 transition-colors duration-300"
              >
                Mark all read
              </button>
            )}
            <button
              onClick={() => setShowNotifications(false)}
              className="p-2 text-slate-400 hover:text-white transition-colors duration-300"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="overflow-y-auto h-full pb-20">
        {notifications.length === 0 ? (
          <div className="p-6 text-center">
            <Bell size={48} className="text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No notifications yet</p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {notifications.map((notification) => {
              const IconComponent = getNotificationIcon(notification.type);
              return (
                <div
                  key={notification.id}
                  onClick={() => markNotificationAsRead(notification.id)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                    notification.isRead
                      ? 'bg-slate-800/30 border-slate-700/30'
                      : 'bg-slate-800/70 border-slate-600/50 hover:bg-slate-800/90'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 bg-gradient-to-r ${getNotificationColor(notification.priority)} rounded-lg flex-shrink-0`}>
                      <IconComponent size={16} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-semibold ${notification.isRead ? 'text-slate-300' : 'text-white'}`}>
                          {notification.title}
                        </h4>
                        {!notification.isRead && (
                          <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                        )}
                      </div>
                      <p className={`text-sm ${notification.isRead ? 'text-slate-400' : 'text-slate-300'}`}>
                        {notification.message}
                      </p>
                      <p className="text-xs text-slate-500 mt-2">
                        {formatDate(notification.date, currentLocale)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"
      dir={textDirection}
    >
      {/* Enhanced Header with Search */}
      <div className="relative overflow-hidden px-4 sm:px-6">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://i.ibb.co/SWZtH1f/background.jpg)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/40 to-blue-800/40 backdrop-blur-sm"></div>
        <div className="relative py-6 sm:py-8">
          {/* Top Bar with Notifications */}
          <div className="flex items-center justify-between mb-6">
            <LanguageSwitcher />
            
            {/* Notifications Button */}
            <button
              onClick={() => setShowNotifications(true)}
              className="relative p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl transition-all duration-300 border border-slate-600/40 backdrop-blur-sm"
              aria-label="View notifications"
            >
              <Bell size={20} className="text-purple-400" />
              {hasUnreadNotifications && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900"></div>
              )}
            </button>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors duration-300"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo and Title */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-6 mb-4">
              <img 
                src="https://i.ibb.co/ksVYVhbC/university-logo.png" 
                alt="University Logo" 
                className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-contain rounded-lg shadow-lg"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                {t('header.title')}
              </h1>
            </div>
            <p className="text-lg text-white font-medium">
              {t('header.fullTitle')}
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Navigation with Accessibility */}
      <div className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-2xl border-b border-slate-700/30 shadow-2xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Desktop Navigation */}
          <div className="hidden md:flex relative bg-gradient-to-r from-slate-800/80 via-slate-700/70 to-slate-800/80 rounded-3xl p-2 my-4 border border-slate-600/40 shadow-2xl backdrop-blur-xl">
            <div 
              className="absolute top-3 bottom-3 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl transition-all duration-700 ease-out shadow-2xl border border-white/20 backdrop-blur-sm"
              style={{
                width: '25%',
                transform: `translateX(${
                  activeTab === 'events' ? '0%' : 
                  activeTab === 'subjects' ? '100%' : 
                  activeTab === 'calendar' ? '200%' : '300%'
                })`
              }}
            />
            
            {navigationItems.map(({ key, label, icon: Icon, description, shortcut }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`relative z-10 flex-1 flex flex-col items-center justify-center space-y-2 py-5 px-2 text-sm font-bold transition-all duration-500 rounded-2xl group ${
                  activeTab === key 
                    ? 'text-white shadow-lg transform scale-105' 
                    : 'text-slate-400 hover:text-purple-200 hover:scale-102'
                } touch-manipulation`}
                aria-label={`${label}: ${description} (${shortcut})`}
                title={`${description} - ${shortcut}`}
              >
                <div className={`p-3 rounded-xl transition-all duration-300 ${
                  activeTab === key 
                    ? 'bg-white/30 shadow-xl backdrop-blur-sm' 
                    : 'bg-slate-700/50 group-hover:bg-purple-600/40'
                }`}>
                  <Icon size={20} className="sm:w-[22px] sm:h-[22px]" />
                </div>
                <span className="text-xs sm:text-sm font-bold tracking-wide">{label}</span>
                <div className={`w-8 h-1 rounded-full transition-all duration-300 ${
                  activeTab === key 
                    ? 'bg-white/90 shadow-lg' 
                    : 'bg-transparent group-hover:bg-purple-400/60'
                }`} />
              </button>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className={`md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
            <div className="bg-slate-800/90 rounded-2xl p-4 my-4 backdrop-blur-xl border border-slate-600/40">
              {navigationItems.map(({ key, label, icon: Icon, description }) => (
                <button
                  key={key}
                  onClick={() => {
                    setActiveTab(key as any);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 mb-2 last:mb-0 ${
                    activeTab === key 
                      ? 'bg-purple-600 text-white' 
                      : 'text-slate-300 hover:bg-purple-600/30 hover:text-purple-200'
                  }`}
                >
                  <Icon size={20} />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">{label}</div>
                    <div className="text-xs opacity-75">{description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content with Breadcrumbs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Breadcrumb />

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('events.title')}</h2>
              <p className="text-slate-300 mb-6 sm:mb-8 px-4">{t('events.subtitle')}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 hover:shadow-2xl touch-manipulation"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-r ${getEventTypeColor(file.type)} rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}>
                      {getEventTypeIcon(file.type)}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white">{file.name}</h3>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center space-x-2 text-sm text-slate-300">
                        <Calendar size={14} />
                        <span>{formatDate(file.date || '', currentLocale)}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-slate-300">
                        <Clock size={14} />
                        <span>{formatTime(file.time || '', currentLocale)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-slate-300">
                      <MapPin size={14} />
                      <span>{file.location}</span>
                    </div>
                    
                    <p className="text-slate-300 text-sm">{file.description}</p>
                    
                    {file.url && file.url !== 'https://' && (
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 active:text-purple-500 transition-all duration-300 p-2 -m-2 touch-manipulation hover:scale-105"
                      >
                        <ExternalLink size={16} />
                        <span>{t('events.eventDetails')}</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Subjects Tab */}
        {activeTab === 'subjects' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('subjects.title')}</h2>
              <p className="text-slate-300 mb-6 sm:mb-8 px-4">{t('subjects.subtitle')}</p>
              
              {/* Enhanced Year Selection */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-white mb-4">{t('subjects.selectYear')}</label>
                <div className="flex flex-wrap justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((year) => (
                    <button
                      key={year}
                      onClick={() => setSelectedYear(year)}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 touch-manipulation ${
                        selectedYear === year
                          ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg'
                          : 'bg-slate-800/50 text-slate-300 hover:bg-purple-600/30 hover:text-purple-200 hover:border-purple-500/50 border border-slate-600'
                      }`}
                      aria-pressed={selectedYear === year}
                    >
                      {t('subjects.year', { year })}
                      <span className="block text-xs opacity-75">
                        {subjectsByYear[year as keyof typeof subjectsByYear]?.reduce((total, semester) => total + semester.subjects.length, 0) || 0} {t('navigation.subjects').toLowerCase()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              {filteredSemesters.map((semester, semesterIndex) => (
                <div key={semesterIndex} className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white mb-2">{semester.name}</h3>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full mx-auto"></div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {semester.subjects.map((subject, subjectIndex) => (
                      <div
                        key={subjectIndex}
                        className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 hover:shadow-2xl touch-manipulation"
                      >
                        <div className="h-2 bg-gradient-to-r from-purple-500 to-purple-600 group-hover:from-purple-400 group-hover:to-purple-500 transition-all duration-300"></div>
                        
                        <div className="p-4 sm:p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl group-hover:scale-110 group-hover:from-purple-400 group-hover:to-purple-500 transition-all duration-300">
                              <FileText className="text-white" size={20} />
                            </div>
                            <div className="text-right">
                              <span className="text-xs bg-purple-600/20 text-purple-300 px-2 py-1 rounded-full block mb-1">
                                {t('subjects.year', { year: selectedYear })}
                              </span>
                              <div className="space-y-1">
                                <span className="text-xs text-slate-400 block">
                                  {t('subjects.credits', { count: subject.credits })}
                                </span>
                                {subject.weeks && (
                                  <span className="text-xs text-slate-400 block">
                                    {t('subjects.weeks', { count: subject.weeks })}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h4 className="text-lg font-semibold text-white">
                                {subject.name}
                              </h4>
                              <button
                                onClick={() => setExpandedSubject(expandedSubject === subject.name ? null : subject.name)}
                                className="p-1 text-slate-400 hover:text-purple-300 transition-colors duration-300"
                                aria-expanded={expandedSubject === subject.name}
                              >
                                {expandedSubject === subject.name ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                              </button>
                            </div>
                            
                            <p className="text-slate-300 text-sm">
                              {subject.description}
                            </p>
                            
                            {expandedSubject === subject.name && (
                              <div className="space-y-3 animate-in fade-in duration-300">
                                <div className="bg-slate-700/30 rounded-lg p-3">
                                  <h5 className="text-sm font-medium text-white mb-2">{t('subjects.studyResources')}</h5>
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2 text-sm text-slate-300">
                                      <FileText size={14} />
                                      <span>{t('subjects.lectureNotes')}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 text-sm text-slate-300">
                                      <BookOpen size={14} />
                                      <span>{t('subjects.textbookReferences')}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 text-sm text-slate-300">
                                      <Calendar size={14} />
                                      <span>{t('subjects.examSchedule')}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar Tab */}
        {activeTab === 'calendar' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('calendar.title')}</h2>
              <p className="text-slate-300 mb-6 sm:mb-8 px-4">{t('calendar.subtitle')}</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sm:p-8">
                <div className="mb-6">
                  <a
                    href="/documents/Academic-Calender-2025-2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 touch-manipulation"
                  >
                    <FileText size={20} />
                    <span>{t('calendar.academicCalendar')}</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
                <div className="flex items-center justify-between mb-8">
                  <button
                    onClick={previousMonth}
                    className="p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 touch-manipulation"
                    aria-label={t('calendar.previousMonth')}
                  >
                    <ChevronLeft className="text-white group-hover:text-purple-200" size={20} />
                  </button>
                  
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white">
                      {formatDate(currentMonth, currentLocale, 'MMMM yyyy')}
                    </h3>
                  </div>
                  
                  <button
                    onClick={nextMonth}
                    className="p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 touch-manipulation"
                    aria-label={t('calendar.nextMonth')}
                  >
                    <ChevronRight className="text-white group-hover:text-purple-200" size={20} />
                  </button>
                </div>
                
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((day) => (
                    <div key={day} className="h-10 flex items-center justify-center font-semibold text-purple-300">
                      {t(`calendar.days.${day}`)}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {renderCalendar()}
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-600">
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <div className="flex items-center space-x-3">
                      <Calendar className="text-purple-400" size={20} />
                      <label className="text-slate-300 font-medium">{t('calendar.quickDate')}:</label>
                    </div>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-base"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Connect Tab */}
        {activeTab === 'connect' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('connect.title')}</h2>
              <p className="text-slate-300 mb-6 sm:mb-8 px-4">{t('connect.subtitle')}</p>
            </div>
            
            {/* Primary Contact Methods */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <a
                href="https://chat.whatsapp.com/KbBFa6VzYtm3OKXYuB1pHs"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sm:p-8 text-center hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-2xl touch-manipulation">
                  <div className="inline-flex p-4 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <MessageCircle className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Join Our Group</h3>
                  <p className="text-slate-400 text-sm mb-4">{t('connect.whatsappDescription')}</p>
                  <div className="inline-flex items-center space-x-2 text-green-400 group-hover:text-green-300 transition-colors duration-300">
                    <span>{t('connect.joinGroup')}</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
              </a>

              <a
                href="mailto:kmsau.contact@gmail.com"
                className="group block"
              >
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sm:p-8 text-center hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-2xl touch-manipulation">
                  <div className="inline-flex p-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Email Us</h3>
                  <p className="text-slate-400 text-sm mb-4">{t('connect.emailDescription')}</p>
                  <div className="inline-flex items-center space-x-2 text-blue-400 group-hover:text-blue-300 transition-colors duration-300">
                    <span>{t('connect.sendEmail')}</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
              </a>

              <a
                href="https://www.instagram.com/riyadhkuwait?igsh=a2xnM3I2amk1bm5y"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sm:p-8 text-center hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-2xl touch-manipulation">
                  <div className="inline-flex p-4 bg-gradient-to-r from-pink-600 to-purple-700 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="text-white w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{t('connect.instagram')}</h3>
                  <p className="text-slate-400 text-sm mb-4">{t('connect.instagramDescription')}</p>
                  <div className="inline-flex items-center space-x-2 text-pink-400 group-hover:text-pink-300 transition-colors duration-300">
                    <span>{t('connect.followUs')}</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions for Mobile */}
      <QuickActions />
      
      {/* Notifications Panel */}
      <NotificationsPanel />
      
      {/* Overlay for notifications */}
      {showNotifications && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setShowNotifications(false)}
        />
      )}

      {/* Watermark */}
      <div className="text-center py-6 border-t border-slate-700/30">
        <p className="text-white text-sm">
          made by{' '}
          <a 
            href="https://cross-link.online" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white hover:text-purple-300 transition-colors duration-300 underline decoration-dotted underline-offset-2"
          >
            cross-link.online
          </a>
        </p>
      </div>
    </div>
  );
}

export default App;