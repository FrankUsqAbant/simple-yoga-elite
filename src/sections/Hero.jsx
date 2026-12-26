import { ArrowRight, Sparkles } from 'lucide-react';
import heroSanctuaryImg from '../assets/hero_sanctuary.webp';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <img src={heroSanctuaryImg} alt="Mujer en postura del guerrero en una sala de madera con luz cálida" className="hero-photo" fetchPriority="high" decoding="async" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>
            La Ingeniería <br />
            <span className="text-gold-gradient">del Silencio</span>
          </h1>
          <p>Yoga boutique para la calma y el alto rendimiento.</p>
          <div className="hero-actions">
            <a href="#santuario" className="btn-gold"><Sparkles size={16} /> Descubrir el Estudio</a>
            <a href="#disciplinas" className="btn-outline-gold">Explorar Disciplinas <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
