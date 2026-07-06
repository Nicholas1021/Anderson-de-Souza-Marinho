import { useState, useEffect } from "react";
import { FaWhatsapp, FaInstagram, FaLinkedin } from "react-icons/fa";
import {
  Brain,
  Heart,
  Wind,
  Star,
  Users,
  Smile,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Linkedin,
  MessageCircle,
  ArrowRight,
  CheckCircle,
  Shield,
  Monitor,
  Clock,
  Sparkles,
  Menu,
  X,
  Quote,
} from "lucide-react";
import andersonPhoto from "@/imports/ChatGPT_Image_5_de_jul._de_2026__22_31_09.png";
const WHATSAPP_NUMBER = "5511997508989";

const WHATSAPP_MESSAGE = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, Anderson! Tudo bem? Encontrei seu site e gostaria de agendar uma consulta. Gostaria de saber os horários disponíveis e como funciona o atendimento."
)}`;

// ── Ψ Symbol SVG ────────────────────────────────────────────────
function PsiSymbol({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M24 4C24 4 8 10 8 26C8 36 15 43 24 44M24 4C24 4 40 10 40 26C40 36 33 43 24 44M24 4V52M14 52H34"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── Blob shapes ──────────────────────────────────────────────────
function Blob({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M320,200Q310,300,220,340Q130,380,80,290Q30,200,80,110Q130,20,230,50Q330,80,340,140Q350,200,320,200Z"
        fill="currentColor"
      />
    </svg>
  );
}

// ── Nav ──────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Abordagens", href: "#abordagens" },
  { label: "Como Funciona", href: "#como-funciona" },
 /* { label: "Depoimentos", href: "#depoimentos" },*/
  { label: "FAQ", href: "#faq" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <PsiSymbol className="w-6 h-6 text-primary" />
          <span
            className="text-foreground font-semibold text-sm tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Anderson Marinho
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden md:inline-flex items-center gap-2 bg-primary text-white text-sm px-5 py-2.5 rounded-full hover:bg-[#6a4f92] transition-colors duration-200 shadow-md shadow-primary/20"
        >
          Agendar Consulta
        </a>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-4 shadow-lg">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-foreground py-1 text-sm"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center gap-2 bg-primary text-white text-sm px-5 py-3 rounded-full"
          >
            Agendar Consulta
          </a>
        </div>
      )}
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F7F4FB] pt-16">
      {/* Background blobs */}
      <Blob className="absolute -top-32 -left-32 w-[480px] text-[#DDD4F0] opacity-60 pointer-events-none" />
      <Blob className="absolute -bottom-24 -right-24 w-[420px] text-[#C4AEE8] opacity-40 pointer-events-none rotate-180" />

      {/* Ψ watermark grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <PsiSymbol
            key={i}
            className={`absolute text-primary/5 w-20 h-20`}
            style={{
              top: `${(i % 4) * 28 + 4}%`,
              left: `${Math.floor(i / 4) * 34 + 5}%`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 gap-10 items-center text-center">
        {/* Text */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 text-xs text-muted-foreground mb-8 shadow-sm">
            <PsiSymbol className="w-3.5 h-3.5 text-primary" />
            Psicólogo Clínico · CRP 06/170568
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.05] mb-6"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            Anderson de
            <br />
            <em className="not-italic text-primary">Souza</em>
            <br />
            Marinho
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            Um espaço seguro e acolhedor para adolescentes e adultos que buscam
            equilíbrio, autoconhecimento e bem-estar emocional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_MESSAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-7 py-4 rounded-full text-sm font-medium hover:bg-[#6a4f92] transition-all duration-200 shadow-lg shadow-primary/25 group"
            >
              Agendar Consulta
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 border border-primary/30 text-primary px-7 py-4 rounded-full text-sm font-medium hover:bg-primary/5 transition-colors duration-200"
            >
              Conhecer mais
            </a>
          </div>

          {/* Stats */}
        <div className="mt-12 flex flex-wrap justify-center gap-8">
            {[
              { value: "Zona Leste", label: "Tatuapé · SP" },
              { value: "Online", label: "e presencial" },
              { value: "Adol. & Adultos", label: "Todos os públicos" },
            ].map(({ value, label }, i) => (
              <div key={i} className="text-center px-4">
                <p
                  className="text-sm font-semibold text-foreground"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Sobre ─────────────────────────────────────────────────────────
function About() {
  return (
    <section id="sobre" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#F0EBF8] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Photo side */}
          <div className="flex justify-center">
            <div className="relative">
         <div className="w-72 md:w-80 h-[560px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-[#DDD4F0]">
  <img
    src={andersonPhoto}
    alt="Anderson de Souza Marinho"
    className="w-full h-full object-cover object-top mix-blend-multiply"
  />
</div>
              {/* CRP card */}
              <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-2xl px-5 py-4 shadow-xl">
                <PsiSymbol className="w-6 h-6 text-white/80 mb-1" />
                <p className="text-xs font-medium">CRP 06/170568</p>
                <p className="text-xs text-white/70">Psicólogo Clínico</p>
              </div>
            </div>
          </div>

          {/* Bio side */}
          <div>
            <span className="inline-block text-xs font-medium tracking-widest text-primary uppercase mb-4">
              Sobre mim
            </span>
            <h2
              className="text-3xl md:text-4xl text-foreground leading-snug mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
            >
              Cuidado com presença, ciência e humanidade
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sou Anderson de Souza Marinho, psicólogo clínico registrado no CRP
              06/170568, com formação especializada para atender adolescentes e adultos
              em diferentes fases da vida.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Atendo de forma presencial no Tatuapé, zona leste de São Paulo, e também
              online — garantindo acesso ao cuidado independente de onde você esteja.
              Minha prática é baseada em abordagens com evidências científicas,
              sempre com escuta genuína, sem julgamentos.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Psicólogo Clínico — CRP 06/170568",
                "Atende adolescentes e adultos",
                "Presencial em Tatuapé, Zona Leste de SP",
                "Atendimento online disponível",
                "Abordagem baseada em Psicologia Analítica",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.5} />
                  {item}
                </li>
              ))}
            </ul>

            <a
             href={WHATSAPP_MESSAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all duration-200"
            >
              Falar pelo WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Abordagens ────────────────────────────────────────────────────
const ABORDAGENS = [
  {
    title: "Psicologia Analítica",
    full: "Abordagem focada no autoconhecimento profundo e na busca por sentido",
    desc: "Trabalho clínico voltado ao desenvolvimento do autoconhecimento e à compreensão do sentido da vida a partir da exploração do mundo interno. Considera a integração entre aspectos conscientes e inconscientes da psique, promovendo o processo de individuação e o fortalecimento da identidade pessoal.",
    icon: Brain,
    color: "bg-[#EDE8F8]",
    iconColor: "text-primary",
  },
];
const AREAS = [
  { icon: Wind, title: "Ansiedade", desc: "Crises, preocupações excessivas e pensamentos intrusivos." },
  { icon: Brain, title: "Depressão", desc: "Tristeza persistente, anedonia e baixa energia." },
  { icon: Users, title: "Relacionamentos", desc: "Conflitos, vínculos e comunicação interpessoal." },
  { icon: Star, title: "Autoestima", desc: "Autoconhecimento, confiança e autovalor." },
  { icon: Shield, title: "Estresse", desc: "Esgotamento emocional e sobrecarga do cotidiano." },
  { icon: Smile, title: "Adolescência", desc: "Transições, identidade e saúde mental jovem." },
];

function Abordagens() {
  return (
    <section id="abordagens" className="py-28 bg-[#F7F4FB]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-medium tracking-widest text-primary uppercase mb-4">
            Abordagens Terapêuticas
          </span>
          <h2
            className="text-3xl md:text-4xl text-foreground leading-snug"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            Como trabalho com você
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto leading-relaxed">
            Utilizo métodos com respaldo científico, escolhidos conforme as necessidades
            únicas de cada pessoa.
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-6 mb-16">
          {ABORDAGENS.map(({ title, full, desc, icon: Icon, color, iconColor }) => (
            <div
              key={title}
              className="bg-white rounded-3xl p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6`}>
                <Icon className={`w-6 h-6 ${iconColor}`} strokeWidth={1.5} />
              </div>
              <p className="text-xs text-muted-foreground font-medium tracking-widest uppercase mb-1">{title}</p>
              <h3
                className="text-lg text-foreground mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
              >
                {full}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Areas grid */}
        <div>
          <h3
            className="text-xl text-foreground text-center mb-8"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            Áreas de Atendimento
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AREAS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 bg-white rounded-2xl px-6 py-5 border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EDE8F8] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">{title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Benefícios ────────────────────────────────────────────────────
const BENEFITS = [
  { icon: CheckCircle, text: "Redução dos sintomas de ansiedade e depressão" },
  { icon: CheckCircle, text: "Maior clareza emocional para tomar decisões" },
  { icon: CheckCircle, text: "Melhora da qualidade dos relacionamentos" },
  { icon: CheckCircle, text: "Ferramentas práticas para o dia a dia" },
  { icon: CheckCircle, text: "Fortalecimento da autoestima e da confiança" },
  { icon: CheckCircle, text: "Reconexão com seus valores e propósito de vida" },
];

function Benefits() {
  return (
    <section className="py-28 bg-[#1E1530] relative overflow-hidden">
      {/* Decorative blobs */}
      <Blob className="absolute -top-20 -right-20 w-80 text-primary/20 pointer-events-none" />
      <Blob className="absolute -bottom-20 -left-20 w-80 text-accent/20 pointer-events-none rotate-90" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="inline-block text-xs font-medium tracking-widest text-[#C4AEE8] uppercase mb-4">
              Resultados
            </span>
            <h2
              className="text-3xl md:text-4xl text-white leading-snug mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
            >
              O que a terapia pode transformar na sua vida
            </h2>
            <p className="text-white/50 leading-relaxed mb-10">
              A psicoterapia é um investimento em si mesmo. Veja os benefícios que
              meus pacientes relatam ao longo do processo.
            </p>
            <a
             href={WHATSAPP_MESSAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white px-7 py-4 rounded-full text-sm font-medium hover:bg-[#6a4f92] transition-colors duration-200 group shadow-lg shadow-primary/30"
            >
              Quero começar
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          <ul className="space-y-3">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-4 bg-white/5 rounded-2xl px-5 py-4 border border-white/10 hover:bg-white/10 transition-colors duration-200"
              >
                <Icon className="w-5 h-5 text-[#C4AEE8] flex-shrink-0" strokeWidth={1.5} />
                <span className="text-sm text-white/80">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ── Como Funciona ─────────────────────────────────────────────────
const STEPS = [
  { num: "01", icon: MessageCircle, title: "Primeiro Contato", desc: "Entre em contato pelo WhatsApp. Respondemos rapidamente para esclarecer dúvidas e agendar." },
  { num: "02", icon: Clock, title: "Sessão Inicial", desc: "Na primeira consulta, você compartilha o que te traz e entendemos juntos o caminho a seguir." },
  { num: "03", icon: Brain, title: "Plano Personalizado", desc: "Definimos abordagem, frequência e objetivos terapêuticos conforme suas necessidades únicas." },
  { num: "04", icon: Sparkles, title: "Progresso Contínuo", desc: "Sessão a sessão, construímos mudanças reais e celebramos cada conquista no seu processo." },
];

function HowItWorks() {
  return (
    <section id="como-funciona" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-medium tracking-widest text-primary uppercase mb-4">
            Processo
          </span>
          <h2
            className="text-3xl md:text-4xl text-foreground leading-snug"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            Como funciona o atendimento
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto leading-relaxed">
            Um caminho claro, sem mistérios. Do primeiro contato até o seu progresso.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {STEPS.map(({ num, icon: Icon, title, desc }, i) => (
            <div key={num} className="relative">
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-0 h-px bg-gradient-to-r from-border to-transparent" />
              )}
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#EDE8F8] flex items-center justify-center border-2 border-white shadow-md">
                    <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                    {num.replace("0", "")}
                  </span>
                </div>
                <h3
                  className="text-base text-foreground mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
                >
                  {title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ── Depoimentos ───────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    name: "Camila R.",
    role: "Designer, 27 anos",
    text: "O Anderson tem uma escuta incrível. Sempre saio das sessões com mais clareza e leveza. Minha ansiedade reduziu muito desde que comecei o processo.",
    initials: "CR",
    color: "bg-[#DDD4F0]",
  },
  {
    name: "Thiago M.",
    role: "Analista, 34 anos",
    text: "Estava em burnout severo quando busquei ajuda. Com o Anderson aprendi a me conhecer de verdade. O processo mudou minha relação com o trabalho e com as pessoas.",
    initials: "TM",
    color: "bg-[#C4AEE8]",
  },
  {
    name: "Juliana P.",
    role: "Estudante, 19 anos",
    text: "Como adolescente, tinha medo de ser julgada. O Anderson criou um ambiente tão seguro que consegui falar coisas que nunca tinha dito a ninguém. Recomendo demais.",
    initials: "JP",
    color: "bg-[#B8CDD8]",
  },
];

/*function Testimonials() {
  return (
    <section id="depoimentos" className="py-28 bg-[#F7F4FB]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-medium tracking-widest text-primary uppercase mb-4">
            Depoimentos
          </span>
          <h2
            className="text-3xl md:text-4xl text-foreground leading-snug"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            O que dizem os pacientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, role, text, initials, color }) => (
            <div
              key={name}
              className="bg-white rounded-3xl p-8 border border-border hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1 italic">
                &ldquo;{text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-xs font-semibold text-foreground">{initials}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{name}</p>
                  <p className="text-xs text-muted-foreground">{role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#C4AEE8] text-[#C4AEE8]" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
*/
// ── FAQ ────────────────────────────────────────────────────────────
const FAQS = [
  { q: "Como sei se preciso de terapia?", a: "A terapia é indicada sempre que seus pensamentos, emoções ou comportamentos estejam afetando sua qualidade de vida. Não é preciso estar em crise — muitas pessoas buscam terapia para se conhecer melhor e crescer." },
  { q: "Atende adolescentes a partir de qual idade?", a: "Atendo adolescentes a partir dos 13 anos, com ou sem a participação dos responsáveis, conforme a necessidade de cada caso e os princípios éticos da psicologia." },
  { q: "As sessões são presenciais ou online?", a: "Ofereço ambas as modalidades. O atendimento presencial acontece no Tatuapé, zona leste de São Paulo. O online é realizado por videochamada com a mesma qualidade e efetividade." },
  { q: "Qual é o valor e a duração das sessões?", a: "Cada sessão tem duração de 50 minutos. O valor e a disponibilidade de horários são informados no primeiro contato pelo WhatsApp." },
  { q: "Como funciona a primeira sessão?", a: "A primeira sessão é de acolhimento e escuta. Você conta o que te trouxe, suas expectativas e histórico. Não há julgamentos — é um espaço seguro para começar." },
  { q: "O sigilo é garantido?", a: "Sim. O sigilo é um princípio ético fundamental da psicologia. Tudo compartilhado nas sessões é completamente confidencial, conforme o Código de Ética do CFP." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-medium tracking-widest text-primary uppercase mb-4">
            Dúvidas
          </span>
          <h2
            className="text-3xl md:text-4xl text-foreground leading-snug"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className="border border-border rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[#F7F4FB] transition-colors duration-200"
                aria-expanded={open === i}
              >
                <span className="text-sm font-medium text-foreground pr-4">{q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section id="contato" className="py-28 bg-[#F7F4FB]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative bg-[#1E1530] rounded-3xl p-12 md:p-16 overflow-hidden text-center">
          <Blob className="absolute -top-20 -left-20 w-72 text-primary/30 pointer-events-none" />
          <Blob className="absolute -bottom-20 -right-20 w-72 text-accent/20 pointer-events-none rotate-180" />

          <div className="relative">
            <PsiSymbol className="w-10 h-10 text-white/20 mx-auto mb-6" />
            <span className="inline-block text-xs font-medium tracking-widest text-[#C4AEE8] uppercase mb-4">
              Primeiro Passo
            </span>
            <h2
              className="text-3xl md:text-5xl text-white leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
            >
              Pronto para cuidar de você?
            </h2>
            <p className="text-white/50 leading-relaxed mb-10 max-w-xl mx-auto">
              Entre em contato hoje mesmo. A primeira conversa é gratuita e sem compromisso
              — para entendermos juntos como posso te ajudar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP_MESSAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#1fba58] transition-colors duration-200 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Agendar Consulta
              </a>
        <a
  href={`mailto:andy.marinho.7@gmail.com?subject=${encodeURIComponent(
    "Agendamento de consulta"
  )}&body=${encodeURIComponent(
    "Olá, Anderson!\n\nGostaria de agendar uma consulta.\n\nMeus horários disponíveis são:\n-\n-\n\nAguardo retorno. Obrigado!"
  )}`}
  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-white/10 transition-colors duration-200"
>
  <Mail className="w-4 h-4" />
  Enviar e-mail
</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── WhatsApp Float ─────────────────────────────────────────────────
function WhatsAppFloat() {
  return (
    <a
     href={WHATSAPP_MESSAGE}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-[#25D366] blur-xl opacity-50 animate-pulse"></div>

        <div className="relative w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300">
          <FaWhatsapp className="text-white text-4xl" />
        </div>
      </div>
    </a>
  );
}

// ── Footer ─────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#1E1530] text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <PsiSymbol className="w-6 h-6 text-[#C4AEE8]" />
              <span
                className="font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Anderson de Souza Marinho
              </span>
            </div>
           <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-6">
  Psicólogo Clínico — CRP 06/170568. Atendimento presencial e online para
  adolescentes e adultos.
</p>

<div className="flex gap-3">
  <a
    href="https://instagram.com/andy__gates"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-110"
  >
    <FaInstagram className="text-white text-lg" />
  </a>
</div>
</div>
          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-white/70">Navegação</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/40 hover:text-white transition-colors duration-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-white/70">Contato & Endereço</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#C4AEE8]" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-white/50 mb-0.5">WhatsApp</p>
                  <p className="text-sm text-white/70">(11) 99750-8989</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#C4AEE8]" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-white/50 mb-0.5">Consultório Presencial</p>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Tatuapé, Zona Leste<br />
                    São Paulo – SP
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Monitor className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#C4AEE8]" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-white/50 mb-0.5">Atendimento Online</p>
                  <p className="text-sm text-white/70">Disponível em todo o Brasil</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/25">
            © 2026 Anderson de Souza Marinho · CRP 06/170568 · Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/25">
            Psicólogo Clínico · Tatuapé · São Paulo – SP
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── App ────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
  className="min-h-screen overflow-x-hidden"
  style={{ fontFamily: "'DM Sans', sans-serif" }}
>
      <Navbar />
      <Hero />
      <About />
      <Abordagens />
      <Benefits />
      <HowItWorks />

    {/* <Testimonials /> */}
      
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
