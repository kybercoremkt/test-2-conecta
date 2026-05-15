import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  Users, 
  Briefcase, 
  GraduationCap, 
  Award,
  ChevronDown,
  MessageSquare,
  Globe,
  DollarSign,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Volume1
} from 'lucide-react';

const Header = ({ isVideoFinished }: { isVideoFinished: boolean }) => (
  <header className={`z-[60] p-4 transition-colors duration-700 ${isVideoFinished ? 'bg-white border-b border-slate-200' : 'bg-black border-b border-white/10'}`}>
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className={`${isVideoFinished ? 'bg-slate-50' : 'bg-white'} p-2 rounded-xl shadow-md transition-colors duration-700`}>
        <img 
          src="https://360conecta.com/img/Logogrande.png" 
          alt="Conecta 360 Logo" 
          className="h-12 md:h-16 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="bg-white p-4 rounded-xl shadow-md transition-colors duration-700">
        <img 
          src="https://www.metlife.com.mx/content/dam/metlifecom/global/icons-header/metlife_logo.png" 
          alt="MetLife Logo" 
          className="h-6 md:h-8 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  </header>
);

const PreQualificationModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black/95 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-white rounded-3xl p-8 md:p-12 max-w-xl w-full shadow-2xl overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
          <div className={`h-full bg-brand transition-all duration-500 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div>
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                  <XCircle className="text-red-500 w-10 h-10" />
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 leading-tight">No es para ti si:</h2>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Buscas sueldo fijo",
                  "No te interesa vender",
                  "No quieres trabajar con personas",
                  "No estás dispuesto a aprender",
                  "Prefieres estabilidad sobre crecimiento"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-700 text-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => setStep(2)}
                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group"
              >
                Continuar <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div>
                <div className="w-16 h-16 bg-brand/20 rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle2 className="text-brand w-10 h-10" />
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 leading-tight">Pero SÍ es para ti si:</h2>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Quieres generar ingresos propios",
                  "Tienes o puedes construir una red de contactos",
                  "Te interesa el mundo financiero",
                  "Buscas crecimiento real",
                  "Estás dispuesto a desarrollar habilidades comerciales"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-700 text-lg">
                    <div className="w-2 h-2 bg-brand rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <button 
                onClick={onClose}
                className="w-full bg-brand text-slate-900 py-5 rounded-2xl font-bold text-xl hover:bg-brand-dark transition-all flex items-center justify-center gap-2 group"
              >
                Deseo aplicar <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const VideoPlayer = ({ onFinished }: { onFinished: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showPauseMessage, setShowPauseMessage] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
        setShowPauseMessage(true);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
        setShowPauseMessage(false);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      const muted = newVolume === 0;
      setIsMuted(muted);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      setIsMuted(newMuted);
      videoRef.current.muted = newMuted;
    }
  };

  return (
    <div 
      className="max-w-[340px] md:max-w-[380px] w-full aspect-[9/16] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative group mx-auto my-4 z-50 border-4 border-slate-800"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      <video
        ref={videoRef}
        src="https://360conecta.com/img/video1.webm"
        className="w-full h-full object-contain cursor-pointer"
        onTimeUpdate={handleTimeUpdate}
        onEnded={onFinished}
        onClick={togglePlay}
        onContextMenu={(e) => e.preventDefault()}
        playsInline
        muted={isMuted}
      />
      
      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent"
          >
            <div className="flex flex-col gap-4">
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand"
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button 
                    onClick={togglePlay}
                    className="w-10 h-10 flex items-center justify-center bg-brand text-slate-900 rounded-full hover:scale-105 transition-transform"
                  >
                    {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                  </button>
                  
                  <div className="flex items-center gap-3 group/volume">
                    <button onClick={toggleMute} className="text-white hover:text-brand transition-colors">
                      {isMuted || volume === 0 ? <VolumeX size={20} /> : volume < 0.5 ? <Volume1 size={20} /> : <Volume2 size={20} />}
                    </button>
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.01" 
                      value={isMuted ? 0 : volume} 
                      onChange={handleVolumeChange}
                      className="w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-brand"
                    />
                  </div>
                </div>
                
                <div className="text-white font-mono text-xs opacity-80">
                  {videoRef.current ? (
                    <>
                      {Math.floor(videoRef.current.currentTime / 60)}:
                      {Math.floor(videoRef.current.currentTime % 60).toString().padStart(2, '0')} / 
                      {Math.floor(videoRef.current.duration / 60)}:
                      {Math.floor(videoRef.current.duration % 60).toString().padStart(2, '0')}
                    </>
                  ) : '0:00 / 0:00'}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isPlaying && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 cursor-pointer z-50 p-6 text-center"
          onClick={togglePlay}
        >
          <div className="w-20 h-20 bg-brand text-slate-900 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
            <Play size={40} fill="currentColor" className="ml-2" />
          </div>
        </div>
      )}
    </div>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-16">
    <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{title}</h2>
    {subtitle && <p className="text-lg text-slate-600 max-w-2xl">{subtitle}</p>}
  </div>
);

const WhatIsIt = () => (
  <section id="que-es" className="section-padding bg-white">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading 
            title="No es un empleo. Es una carrera basada en resultados."
            subtitle="En Conecta 360 formamos Consultores de Seguros profesionales afiliados a MetLife."
          />
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="text-brand w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1 text-slate-900">Aquí no cumples horario</h3>
                <p className="text-slate-600">Tú decides cuándo y cómo trabajar. Eres dueño de tu tiempo.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                <TrendingUp className="text-brand w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1 text-slate-900">Construyes un ingreso propio</h3>
                <p className="text-slate-600">Sin límites. Tus resultados determinan directamente cuánto ganas.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                <Users className="text-brand w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1 text-slate-900">Monetiza tu red</h3>
                <p className="text-slate-600">Aprende a ofrecer soluciones reales en protección patrimonial a quienes ya confían en ti.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://360conecta.com/img/labuena.jpeg" 
            alt="Consultores Conecta 360" 
            className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -left-6 bg-brand text-slate-900 p-6 rounded-2xl shadow-xl hidden md:block">
            <p className="text-2xl font-bold">MetLife</p>
            <p className="text-sm font-semibold opacity-80">Respaldo Internacional</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const WhatYouWillDo = () => {
  const steps = [
    "Detectar necesidades reales",
    "Asesorar personas en protección patrimonial",
    "Ofrecer soluciones personalizadas",
    "Construir tu propia cartera de clientes",
    "Generar ingresos directamente de tus resultados"
  ];

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src="https://360conecta.com/img/consejo.jpeg" 
              alt="Capacitación y Consejo" 
              className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 md:order-2">
            <SectionHeading title="¿Qué implica esta carrera?" />
            <div className="grid gap-4">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                  <div className="w-8 h-8 bg-brand text-slate-900 rounded-full flex items-center justify-center font-bold shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-lg font-medium text-slate-800">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Offers = () => {
  const items = [
    { icon: <DollarSign />, title: "Sin inversión inicial", desc: "Solo tiempo y disciplina" },
    { icon: <GraduationCap />, title: "Formación profesional", desc: "Capacitación completa desde cero" },
    { icon: <Award />, title: "Certificación formal", desc: "Te preparas como consultor profesional" },
    { icon: <MessageSquare />, title: "Acompañamiento", desc: "Mentoría durante el proceso" },
    { icon: <ShieldCheck />, title: "Respaldo de MetLife", desc: "La aseguradora #1 del mundo" },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Te damos todo para empezar" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
              <div className="text-brand mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    "Ingresos sin límite",
    "Horarios flexibles",
    "Trabajo remoto o híbrido",
    "Crecimiento basado en resultados",
    "Desarrollo profesional y financiero"
  ];

  return (
    <section className="section-padding bg-brand text-slate-900">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Lo que puedes construir" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-center gap-3 bg-white/20 p-6 rounded-2xl backdrop-blur-sm">
              <CheckCircle2 className="text-slate-900 shrink-0" />
              <span className="text-lg font-bold">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FilterSection = () => {
  const noParaTi = [
    "Buscas sueldo fijo",
    "No te interesa vender",
    "No quieres trabajar con personas",
    "No estás dispuesto a aprender",
    "Prefieres estabilidad sobre crecimiento"
  ];

  const siParaTi = [
    "Quieres generar ingresos propios",
    "Tienes o puedes construir una red de contactos",
    "Te interesa el mundo financiero",
    "Buscas crecimiento real",
    "Estás dispuesto a desarrollar habilidades comerciales"
  ];

  return (
    <section className="section-padding bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Esta carrera no es para todos</h2>
          <p className="text-xl text-slate-400">Seamos honestos desde el principio.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-slate-800/50 p-8 rounded-3xl border border-red-500/20">
            <div className="flex items-center gap-3 mb-8">
              <XCircle className="text-red-500 w-8 h-8" />
              <h3 className="text-2xl font-bold">No es para ti si:</h3>
            </div>
            <ul className="space-y-4">
              {noParaTi.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-brand/10 p-8 rounded-3xl border border-brand/20">
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle2 className="text-brand w-8 h-8" />
              <h3 className="text-2xl font-bold">Pero SÍ es para ti si:</h3>
            </div>
            <ul className="space-y-4">
              {siParaTi.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 bg-brand rounded-full mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhoWeSeek = () => {
  const profiles = [
    "Emprendedores",
    "Freelancers",
    "Coaches / entrenadores",
    "Asesores inmobiliarios",
    "Profesionales independientes",
    "Personas con networking activo"
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <SectionHeading title="Perfiles que mejor funcionan en esta carrera" />
            <div className="grid grid-cols-2 gap-4">
              {profiles.map((profile, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 text-center font-bold text-slate-700 border border-slate-100 text-sm md:text-base">
                  {profile}
                </div>
              ))}
            </div>
          </div>
          <div>
            <img 
              src="https://360conecta.com/img/grupo1.jpeg" 
              alt="Equipo Conecta 360" 
              className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Comparison = () => {
  const rows = [
    { aspect: "Ingreso", job: "Fijo", career: "Ilimitado" },
    { aspect: "Horarios", job: "Rígidos", career: "Flexibles" },
    { aspect: "Crecimiento", job: "Limitado", career: "Escalable" },
    { aspect: "Control", job: "Bajo", career: "Total" },
    { aspect: "Formación", job: "Limitada", career: "Incluida" },
  ];

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Empleo vs Carrera como Consultor" />
        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-4 md:p-6 font-bold text-sm md:text-base">Aspecto</th>
                <th className="p-4 md:p-6 font-bold text-sm md:text-base">Empleo tradicional</th>
                <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand">Conecta 360</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors text-sm md:text-base">
                  <td className="p-4 md:p-6 font-semibold text-slate-500">{row.aspect}</td>
                  <td className="p-4 md:p-6 text-slate-700">{row.job}</td>
                  <td className="p-4 md:p-6 font-bold text-brand-dark">{row.career}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "¿Necesito experiencia?", a: "No. Te capacitamos desde cero." },
    { q: "¿Cuánto cuesta entrar?", a: "Nada. No hay inversión inicial." },
    { q: "¿Tengo que dejar mi trabajo?", a: "No. Puedes empezar como ingreso adicional." },
    { q: "¿Es multinivel?", a: "No. Tus ingresos dependen de tus ventas." },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-3xl mx-auto">
        <SectionHeading title="Preguntas frecuentes" />
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
              <p className="text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const countryCodes = [
  { code: '+52', name: 'MX' },
  { code: '+1', name: 'US/CA' },
  { code: '+34', name: 'ES' },
  { code: '+57', name: 'CO' },
  { code: '+54', name: 'AR' },
  { code: '+56', name: 'CL' },
  { code: '+51', name: 'PE' },
  { code: '+506', name: 'CR' },
  { code: '+507', name: 'PA' },
  { code: '+593', name: 'EC' },
];

const ApplicationFormInner = ({ id, onEtapaReached }: { id?: string, onEtapaReached: () => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    whatsapp: '',
    countryCode: '+52',
    email: '',
    edad: '',
    escolaridad: '',
    redContactos: '',
    motivacion: '',
    acceptCommissions: false
  });
  const [utms, setUtms] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const capturedUtms: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_adset', 'utm_ad'].forEach(param => {
      const val = params.get(param);
      if (val) capturedUtms[param] = val;
    });
    setUtms(capturedUtms);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (formData.escolaridad === 'secundaria' || formData.edad === '18 a 23') {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      let finalWhatsapp = `${formData.countryCode}${formData.whatsapp}`;
      if (formData.countryCode === '+52') {
        const cleanNumber = formData.whatsapp.replace(/\s+/g, '');
        finalWhatsapp = `+521${cleanNumber}`;
      }

      const payload = {
        ...formData,
        whatsapp: finalWhatsapp,
        ...utms,
        timestamp: new Date().toISOString(),
        source_url: window.location.href
      };

      await fetch('https://n8n.srv1410797.hstgr.cloud/webhook-test/ea1c36c2-b1bc-4e0a-8081-8d373b329221', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      onEtapaReached();
    } catch (error) {
      console.error('Error submitting form:', error);
      onEtapaReached();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  if (submitted) {
    return (
      <div className="py-10 text-center">
        <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-brand" />
        <h2 className="text-2xl font-bold mb-2">¡Aplicación enviada!</h2>
        <p className="text-slate-600">Nos pondremos en contacto contigo pronto.</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={handleSubmit} className="space-y-4">
      {Object.entries(utms).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Nombre completo</label>
        <input 
          required 
          name="nombre" 
          value={formData.nombre} 
          onChange={handleInputChange} 
          type="text" 
          className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-sm font-medium" 
          placeholder="Tu nombre completo" 
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">WhatsApp</label>
        <div className="flex gap-2">
          <select 
            name="countryCode"
            value={formData.countryCode}
            onChange={handleInputChange}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-xs w-[85px] shrink-0 font-bold text-slate-700"
          >
            {countryCodes.map(c => (
              <option key={c.code} value={c.code}>{c.code}</option>
            ))}
          </select>
          <input 
            required 
            name="whatsapp" 
            value={formData.whatsapp} 
            onChange={handleInputChange} 
            type="tel" 
            className="flex-1 min-w-0 p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-sm font-medium" 
            placeholder="Número de contacto" 
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email</label>
        <input 
          required 
          name="email" 
          value={formData.email} 
          onChange={handleInputChange} 
          type="email" 
          className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-sm font-medium" 
          placeholder="tu@email.com" 
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Edad</label>
          <select 
            required 
            name="edad" 
            value={formData.edad} 
            onChange={handleInputChange} 
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-sm text-slate-700 font-medium"
          >
            <option value="">Selecciona tu rango de edad</option>
            <option value="18 a 23">18 a 23 años</option>
            <option value="24 a 30">24 a 30 años</option>
            <option value="30 a 40">30 a 40 años</option>
            <option value="40 a 60">40 a 60 años</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Escolaridad</label>
          <select 
            required 
            name="escolaridad" 
            value={formData.escolaridad} 
            onChange={handleInputChange} 
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-sm text-slate-700 font-medium"
          >
            <option value="">Selecciona una opción</option>
            <option value="secundaria">Secundaria</option>
            <option value="preparatoria">Preparatoria</option>
            <option value="licenciatura">Licenciatura</option>
            <option value="posgrado">Posgrado</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">¿Qué te motiva a aplicar?</label>
        <textarea 
          required 
          name="motivacion" 
          value={formData.motivacion} 
          onChange={handleInputChange} 
          placeholder="Cuéntanos un poco sobre ti"
          className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand outline-none transition-all text-sm font-medium h-24 resize-none"
        />
      </div>

      <div className="flex items-start gap-2 bg-brand/5 p-4 rounded-xl border border-brand/10">
        <input 
          required 
          name="acceptCommissions" 
          checked={formData.acceptCommissions} 
          onChange={handleInputChange} 
          type="checkbox" 
          className="mt-1 w-5 h-5 rounded border-slate-300 text-brand focus:ring-brand" 
        />
        <label className="text-xs text-slate-600 font-semibold leading-tight">Entiendo que es una carrera basada 100% en comisiones y resultados.</label>
      </div>

      <button 
        disabled={isSubmitting} 
        type="submit" 
        className="w-full bg-brand text-slate-900 py-4 rounded-xl font-bold text-lg hover:bg-brand-dark transition-all shadow-lg flex items-center justify-center gap-2 group"
      >
        {isSubmitting ? 'Enviando...' : 'Aplicar ahora'} 
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </form>
  );
};

const FinalCTA = () => (
  <section className="section-padding bg-slate-900 text-white text-center">
    <div className="max-w-3xl mx-auto">
      <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Si esto te hizo sentido, aplica.</h2>
      <p className="text-xl text-slate-400 mb-10 leading-relaxed">
        No es para todos. Pero si es para ti… puede cambiar tu forma de generar ingresos.
      </p>
      <a href="#form" className="inline-flex items-center gap-2 bg-brand text-slate-900 px-10 py-5 rounded-2xl font-bold text-2xl hover:bg-brand-dark transition-all group">
        Quiero participar <ArrowRight className="w-7 h-7 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  </section>
);

const CertificationBanner = () => (
  <section className="py-12 bg-white border-y border-slate-100">
    <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
      <div className="flex gap-4 items-center">
        <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-50">
          <img 
            src="https://360conecta.com/img/Logogrande.png" 
            alt="Conecta 360 Logo" 
            className="h-12 md:h-16 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-50">
          <img 
            src="https://www.metlife.com.mx/content/dam/metlifecom/global/icons-header/metlife_logo.png" 
            alt="MetLife Logo" 
            className="h-8 md:h-10 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <div>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
          Promotoría certificada por MetLife
        </h2>
        <p className="text-slate-600 mt-2">
          Garantizamos los más altos estándares de calidad y profesionalismo en el sector asegurador.
        </p>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-slate-200 bg-white text-center text-slate-500 text-sm">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-brand" />
        <span className="font-bold text-slate-900">CONECTA 360</span>
      </div>
      <p>© 2026 Conecta 360. Respaldado por MetLife. Todos los derechos reservados.</p>
      <div className="flex gap-6">
        <a href="https://360conecta.com/aviso-de-privacidad" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">Aviso de Privacidad</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [videoFinished, setVideoFinished] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isEtapaView, setIsEtapaView] = useState(false);
  const [showPreQual, setShowPreQual] = useState(true);

  useEffect(() => {
    setIsMounted(true);
    if (window.location.pathname === '/etapa') {
      setIsEtapaView(true);
    }

    const handlePopState = () => {
      setIsEtapaView(window.location.pathname === '/etapa');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (!isMounted) {
    return <div className="min-h-screen bg-slate-50" />;
  }

  if (isEtapaView) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header isVideoFinished={true} />
        <main className="section-padding flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
          <div className="max-w-3xl mx-auto">
            <div className="w-24 h-24 bg-brand rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-brand/20">
              <CheckCircle2 className="w-12 h-12 text-slate-900" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">¡Paso 1 completado!</h1>
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 mb-8">
              <p className="text-xl text-slate-700 mb-8 leading-relaxed">
                Gracias por tu interés en iniciar tu carrera con nosotros. Tu información ha sido recibida correctamente.
              </p>
              <div className="space-y-6 text-left max-w-md mx-auto">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center shrink-0">
                    <MessageSquare className="text-brand w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Mensaje de WhatsApp</p>
                    <p className="text-slate-600">Recibirás un mensaje automático con los detalles de la siguiente etapa.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center shrink-0">
                    <Globe className="text-brand w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Correo Electrónico</p>
                    <p className="text-slate-600">Te hemos enviado un email con la información detallada del proceso.</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-slate-500 italic">Por favor, mantente atento a tus notificaciones.</p>
          </div>
        </main>
        <footer className="py-12 bg-white text-center border-t border-slate-200">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest mb-4">© 2026 Conecta 360 & MetLife</p>
          <a href="https://360conecta.com/aviso-de-privacidad" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-brand transition-colors text-sm underline underline-offset-4">Aviso de Privacidad</a>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <PreQualificationModal isOpen={showPreQual} onClose={() => setShowPreQual(false)} />
      
      <Header isVideoFinished={true} />

      <main>
        {/* Hero Section: Responsive Layout */}
        <section className="bg-slate-900 py-12 md:py-20 px-6 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,179,2,0.1),transparent_50%)] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            <div className="text-center mb-12 max-w-4xl">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-white"
              >
                Esta carrera <span className="text-brand">no es para todos…</span>
              </motion.h1>
            </div>

            {/* Desktop Side-by-Side / Mobile Sequential */}
            <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch justify-center">
              {/* Form Side */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className="w-full max-w-lg bg-white p-6 md:p-10 rounded-[2.5rem] shadow-2xl relative z-10 border border-white/20">
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Inicia tu aplicación</h3>
                  <ApplicationFormInner 
                    id="hero-form" 
                    onEtapaReached={() => {
                      window.history.pushState(null, '', '/etapa');
                      setIsEtapaView(true);
                      window.scrollTo(0, 0);
                    }} 
                  />
                </div>
              </div>

              {/* Video Side */}
              <div className="w-full lg:w-1/2 flex flex-col">
                <div className="flex flex-col h-full bg-slate-800/40 rounded-[2.5rem] p-6 md:p-10 border border-white/5 items-center justify-center">
                  <div className="w-full">
                    <VideoPlayer onFinished={() => setVideoFinished(true)} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CertificationBanner />
        <WhatIsIt />
        <WhatYouWillDo />
        <Offers />
        <Benefits />
        <FilterSection />
        <WhoWeSeek />
        <Comparison />
        <FAQ />
        
        {/* Bottom Form Section */}
        <section className="bg-slate-50 py-20 px-6">
          <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center uppercase tracking-tight">Postularme ahora</h3>
            <ApplicationFormInner 
              id="bottom-form" 
              onEtapaReached={() => {
                window.history.pushState(null, '', '/etapa');
                setIsEtapaView(true);
                window.scrollTo(0, 0);
              }} 
            />
          </div>
        </section>
        
        <FinalCTA />
        <Footer />
      </main>
    </div>
  );
}
