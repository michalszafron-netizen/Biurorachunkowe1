import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, CheckCircle2, Star, Calculator, ArrowRight, Users, Briefcase, Award } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O firmie', href: '#o-firmie' },
    { name: 'Misja', href: '#misja' },
    { name: 'Usługi', href: '#uslugi' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <nav className={cn(
      "fixed w-full z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-brand-offwhite/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-serif font-bold text-brand-orange tracking-tight">
          HumanFace<span className="text-stone-800">Tax</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-brand-orange transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#kontakt" 
            className="bg-brand-orange text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-orange/90 transition-all shadow-md hover:shadow-lg"
          >
            Bezpłatna konsultacja
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-offwhite shadow-xl md:hidden p-6 space-y-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="block text-lg font-medium hover:text-brand-orange"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#kontakt" 
              onClick={() => setIsOpen(false)}
              className="block bg-brand-orange text-white text-center px-6 py-3 rounded-xl font-medium"
            >
              Bezpłatna konsultacja
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1920" 
          alt="Advisor talking to client over coffee" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-offwhite via-brand-offwhite/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-semibold mb-6">
            Twoje bezpieczeństwo, nasz priorytet
          </span>
          <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-6">
            Księgowość z <br />
            <span className="text-brand-orange italic">ludzką twarzą</span>
          </h1>
          <p className="text-xl text-stone-600 mb-8 max-w-lg leading-relaxed">
            Wierzymy, że liczby to tylko początek. Budujemy relacje oparte na zaufaniu, 
            doradztwie i pełnym wsparciu Twojego biznesu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#kontakt" className="bg-brand-orange text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-brand-orange/90 transition-all shadow-lg text-center">
              Rozpocznij współpracę
            </a>
            <a href="#uslugi" className="border border-stone-300 px-8 py-4 rounded-full text-lg font-medium hover:bg-stone-50 transition-all text-center">
              Poznaj nasze usługi
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" 
              alt="Professional accountant" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange">
              <Award size={24} />
            </div>
            <div>
              <p className="text-sm text-stone-500 font-medium">Doświadczenie</p>
              <p className="text-xl font-bold">15 lat na rynku</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Mission = () => {
  return (
    <section id="misja" className="py-24 bg-brand-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-md" alt="Office" referrerPolicy="no-referrer" />
                <div className="bg-brand-orange p-8 rounded-2xl text-white">
                  <h3 className="text-3xl font-serif mb-2">100%</h3>
                  <p className="text-sm opacity-90 uppercase tracking-wider">Bezpieczeństwa</p>
                </div>
              </div>
              <div className="pt-8 space-y-4">
                <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <h3 className="text-3xl font-serif mb-2 text-brand-orange">500+</h3>
                  <p className="text-sm text-stone-500 uppercase tracking-wider">Zadowolonych firm</p>
                </div>
                <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-md" alt="Team" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-5xl font-serif mb-8 leading-tight">Nasza misja: Twoje <span className="italic text-brand-orange">bezpieczeństwo</span></h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              W gąszczu przepisów i ciągłych zmian podatkowych, my jesteśmy Twoją bezpieczną przystanią. 
              Naszym celem nie jest tylko księgowanie faktur, ale aktywne wspieranie Twojego wzrostu 
              poprzez rzetelne doradztwo i bliski kontakt.
            </p>
            <ul className="space-y-4">
              {[
                "Pełna odpowiedzialność za prowadzone księgi",
                "Reprezentacja przed urzędami (US, ZUS)",
                "Bieżące informowanie o zmianach w prawie",
                "Indywidualny opiekun dla każdej firmy"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-stone-700 font-medium">
                  <CheckCircle2 className="text-brand-orange" size={20} />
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

const Services = () => {
  const services = [
    {
      title: "KPiR",
      desc: "Uproszczona księgowość dla jednoosobowych działalności i spółek cywilnych.",
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      title: "Ryczałt",
      desc: "Obsługa ewidencji przychodów dla przedsiębiorców rozliczających się ryczałtem.",
      icon: <Calculator className="w-8 h-8" />
    },
    {
      title: "Pełna Księgowość",
      desc: "Kompleksowe prowadzenie ksiąg rachunkowych dla spółek z o.o. i innych podmiotów.",
      icon: <Users className="w-8 h-8" />
    },
    {
      title: "Kadry i Płace",
      desc: "Rozliczanie wynagrodzeń, prowadzenie akt osobowych i obsługa ZUS.",
      icon: <CheckCircle2 className="w-8 h-8" />
    }
  ];

  return (
    <section id="uslugi" className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-5xl font-serif mb-4">Kompleksowe wsparcie</h2>
        <p className="text-stone-500 max-w-2xl mx-auto">Dostosowujemy się do potrzeb Twojego biznesu, niezależnie od jego skali.</p>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-stone-100 hover:border-brand-orange/30 hover:shadow-xl transition-all group">
            <div className="w-16 h-16 bg-brand-beige rounded-2xl flex items-center justify-center text-brand-orange mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors">
              {s.icon}
            </div>
            <h3 className="text-2xl font-serif mb-4">{s.title}</h3>
            <p className="text-stone-600 text-sm leading-relaxed mb-6">{s.desc}</p>
            <a href="#kontakt" className="text-brand-orange font-semibold flex items-center gap-2 text-sm uppercase tracking-wider">
              Szczegóły <ArrowRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const TaxCalculator = () => {
  const [taxType, setTaxType] = useState('kpir');
  const [invoices, setInvoices] = useState(10);

  const calculatePrice = () => {
    let base = 0;
    if (taxType === 'kpir') base = 200;
    if (taxType === 'ryczalt') base = 150;
    if (taxType === 'pelna') base = 800;
    
    const extra = Math.max(0, invoices - 10) * 10;
    const total = base + extra;
    return { min: total, max: Math.round(total * 1.2) };
  };

  const price = calculatePrice();

  return (
    <section className="py-24 bg-brand-beige">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12">
            <h2 className="text-4xl font-serif mb-8 text-center">Wstępna wycena</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { id: 'kpir', label: 'KPiR' },
                { id: 'ryczalt', label: 'Ryczałt' },
                { id: 'pelna', label: 'Pełna Księgowość' }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setTaxType(type.id)}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all text-center font-medium",
                    taxType === type.id 
                      ? "border-brand-orange bg-brand-orange/5 text-brand-orange" 
                      : "border-stone-100 hover:border-stone-200"
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>

            <div className="mb-12">
              <label className="block text-sm font-semibold text-stone-500 uppercase tracking-wider mb-4">
                Ilość faktur miesięcznie: <span className="text-brand-orange text-lg">{invoices}</span>
              </label>
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={invoices}
                onChange={(e) => setInvoices(parseInt(e.target.value))}
                className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-brand-orange"
              />
            </div>

            <div className="bg-brand-beige/50 p-8 rounded-2xl text-center">
              <p className="text-stone-500 mb-2 uppercase tracking-widest text-xs font-bold">Szacunkowy koszt netto</p>
              <div className="text-5xl font-serif text-brand-orange mb-4">
                {price.min} - {price.max} zł
              </div>
              <p className="text-stone-400 text-sm italic">Ostateczna cena zależy od specyfiki branży i dodatkowych usług.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Professionalism = () => {
  const reviews = [
    { name: "Marek Kowalski", company: "Tech Solutions", text: "Najlepsze biuro z jakim współpracowałem. Zawsze pomocni i merytoryczni.", rating: 5 },
    { name: "Anna Nowak", company: "Studio Design", text: "Pełen profesjonalizm i spokój o finanse firmy. Polecam każdemu przedsiębiorcy.", rating: 5 },
    { name: "Piotr Wiśniewski", company: "Bud-Max", text: "Księgowość z ludzką twarzą to nie tylko hasło, to fakt. Bardzo bliski kontakt.", rating: 5 },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif mb-4">Zaufali nam</h2>
          <div className="flex justify-center items-center gap-2 text-yellow-500 mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
            <span className="text-stone-800 font-bold ml-2 text-xl">4.9/5</span>
          </div>
          <p className="text-stone-500">Opinie naszych klientów z Google Maps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-brand-offwhite p-8 rounded-3xl border border-stone-100 shadow-sm">
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[...Array(r.rating)].map((_, i) => <Star key={i} fill="currentColor" size={14} />)}
              </div>
              <p className="text-stone-700 italic mb-6">"{r.text}"</p>
              <div>
                <p className="font-bold text-stone-900">{r.name}</p>
                <p className="text-sm text-stone-500">{r.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  return (
    <section id="o-firmie" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-serif mb-8">Poznaj nas bliżej</h2>
            <p className="text-lg text-stone-600 mb-6 leading-relaxed">
              Jesteśmy zespołem pasjonatów, którzy od 15 lat udowadniają, że księgowość 
              może być prosta i przyjazna. Nasze biuro to miejsce, gdzie kawa smakuje 
              dobrze, a problemy podatkowe znikają.
            </p>
            <p className="text-lg text-stone-600 mb-10 leading-relaxed">
              Dzielimy się wiedzą i pokazujemy naszą codzienność w mediach społecznościowych. 
              Dołącz do naszej społeczności!
            </p>
            
            <div className="flex gap-6">
              <a href="#" className="flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all border border-stone-100 group">
                <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-xl flex items-center justify-center text-white">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-widest">Instagram</p>
                  <p className="font-bold">@humanface_tax</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all border border-stone-100 group">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Facebook size={20} />
                </div>
                <div>
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-widest">Facebook</p>
                  <p className="font-bold">HumanFace Accounting</p>
                </div>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg mt-12" alt="Team meeting" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg" alt="Office space" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-orange/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data: any) => {
    console.log(data);
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-serif mb-8">Porozmawiajmy o Twoim biznesie</h2>
            <p className="text-stone-400 text-lg mb-12">
              Masz pytania? Chcesz otrzymać indywidualną ofertę? 
              Zadzwoń do nas lub wypełnij formularz – odpowiemy w ciągu 24h.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-bold uppercase tracking-widest mb-1">Zadzwoń</p>
                  <p className="text-2xl font-medium">+48 123 456 789</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-bold uppercase tracking-widest mb-1">Napisz</p>
                  <p className="text-2xl font-medium">biuro@humanfacetax.pl</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-bold uppercase tracking-widest mb-1">Odwiedź nas</p>
                  <p className="text-2xl font-medium">ul. Przykładowa 12, 00-001 Warszawa</p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-3xl overflow-hidden h-64 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.594474773624!2d21.0122287!3d52.2296756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669aa03aa9%3A0x383baec4ca19781!2sWarszawa!5e0!3m2!1spl!2spl!4v1710141227300!5m2!1spl!2spl" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2rem] text-stone-800">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-serif mb-4">Dziękujemy!</h3>
                <p className="text-stone-500">Twoja wiadomość została wysłana. Skontaktujemy się z Tobą niebawem.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-brand-orange font-bold underline">Wyślij kolejną</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Imię i Nazwisko</label>
                    <input 
                      {...register("name", { required: true })}
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors"
                      placeholder="Jan Kowalski"
                    />
                    {errors.name && <span className="text-red-500 text-xs mt-1">To pole jest wymagane</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Telefon</label>
                    <input 
                      {...register("phone")}
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors"
                      placeholder="+48 ..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Email</label>
                  <input 
                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors"
                    placeholder="email@przyklad.pl"
                  />
                  {errors.email && <span className="text-red-500 text-xs mt-1">Podaj poprawny email</span>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Wiadomość</label>
                  <textarea 
                    {...register("message", { required: true })}
                    rows={4}
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors resize-none"
                    placeholder="W czym możemy pomóc?"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-orange/90 transition-all shadow-lg"
                >
                  Wyślij wiadomość
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-stone-950 text-stone-500 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-serif font-bold text-brand-orange">
          HumanFace<span className="text-white">Tax</span>
        </div>
        <div className="flex gap-8 text-sm">
          <a href="#" className="hover:text-white transition-colors">Polityka prywatności</a>
          <a href="#" className="hover:text-white transition-colors">Regulamin</a>
          <a href="#" className="hover:text-white transition-colors">RODO</a>
        </div>
        <p className="text-sm">© 2026 HumanFaceTax. Wszystkie prawa zastrzeżone.</p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Mission />
      <Services />
      <TaxCalculator />
      <Professionalism />
      <AboutUs />
      <Contact />
      <Footer />
    </div>
  );
}
