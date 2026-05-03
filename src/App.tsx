/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  CheckCircle2, 
  ChevronRight, 
  Target, 
  Eye, 
  Zap, 
  Link as LinkIcon, 
  TrendingUp, 
  History, 
  PlayCircle,
  Users,
  Award,
  Calendar,
  Lock,
  Star
} from "lucide-react";

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  const stagger = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-brand-deep overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-6">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-gold/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-blue-accent/20 blur-[150px] rounded-full" />
        </div>

        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-left"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/5 text-brand-gold-light text-sm font-medium tracking-widest uppercase mb-6">
              A Experiência que Altera seu Jogo
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-8">
              <span className="text-white block">Acesse Seus</span>
              <span className="text-gold-gradient">Recursos Internos</span>
            </h1>
            <p className="text-xl text-brand-cream/70 leading-relaxed max-w-xl mb-10 font-light">
              Desperte os recursos que podem desbloquear sua prosperidade, 
              sua performance e sua liderança pessoal. O seu próximo nível não depende 
              de se tornar outra pessoa.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="gold-gradient text-brand-deep font-bold px-8 py-4 rounded-lg shadow-[0_0_20px_rgba(216,169,75,0.4)] hover:shadow-[0_0_30px_rgba(216,169,75,0.6)] transition-all flex items-center justify-center gap-2 group">
                GARANTIR MINHA VAGA <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-4 py-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-deep bg-brand-navy flex items-center justify-center text-[10px] font-bold">
                      {i === 4 ? "+500" : <Users className="w-4 h-4 text-brand-gold" />}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-brand-cream/60">
                  <span className="text-brand-gold font-bold">500+</span> Vidas Transformadas
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl border-2 border-brand-gold/20 shadow-2xl overflow-hidden glass-morphism">
              <img 
                src="fabian2.png" 
                alt="Fabian - Eu Vencedor" 
                className="w-full h-auto object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-deep via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-brand-navy/60 backdrop-blur-md border border-brand-gold/20">
                <p className="text-brand-gold font-serif italic text-lg leading-tight">
                  "O seu próximo nível depende de acessar os recursos que já existem dentro de você."
                </p>
              </div>
            </div>
            {/* Decorative Glows */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/20 blur-[60px] rounded-full z-0" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-blue-accent/40 blur-[60px] rounded-full z-0" />
          </motion.div>
        </div>
      </section>

      {/* Quebra de Crença Section */}
      <section className="py-24 px-6 bg-brand-navy/30 relative">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl md:text-5xl font-serif mb-8 text-white">
              Você não precisa <span className="italic text-brand-gold">começar do zero.</span>
            </h2>
            <p className="text-xl text-brand-cream/80 mb-12 font-light leading-relaxed">
              A maioria das pessoas acredita que novos resultados exigem novas técnicas complexas ou fórmulas mágicas. 
              A verdade é que você já possui o motor — só precisa parar de operar no automático.
            </p>
            <div className="luminous-divider mb-12" />
            <p className="text-2xl text-brand-gold-light font-medium italic">
              "Precisa parar de operar no automático para finalmente assumir o comando."
            </p>
          </motion.div>
        </div>
      </section>

      {/* O Conflito Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn} className="order-2 lg:order-1">
              <div className="premium-card p-1">
                <img 
                  src="fabian1.png" 
                  alt="A Busca Externa" 
                  className="rounded-lg w-full h-auto object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div {...fadeIn} className="order-1 lg:order-2">
              <h2 className="text-4xl font-serif mb-8 leading-tight">
                Muita gente busca fora aquilo que ainda não <span className="text-brand-gold">aprendeu a acessar dentro.</span>
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Busca mais técnicas", desc: "Acumulam ferramentas sem saber como aplicá-las com clareza." },
                  { title: "Busca mais fórmulas", desc: "Seguem roteiros de outros enquanto ignoram sua própria força original." },
                  { title: "Busca mais validação", desc: "Dependem do olhar externo para se sentirem potentes." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-deep transition-all duration-300">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1 group-hover:text-brand-gold transition-colors">{item.title}</h4>
                      <p className="text-brand-cream/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-10 text-brand-cream font-medium border-l-4 border-brand-gold pl-6 py-2">
                O resultado? Continuam desconectados da própria força e frustrados com a estagnação.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* A Nova Perspectiva Section */}
      <section className="py-24 px-6 bg-brand-deep text-center relative">
        <div className="absolute inset-0 bg-brand-gold/5 blur-[150px] pointer-events-none" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div {...fadeIn}>
            <span className="text-brand-gold font-bold tracking-widest uppercase mb-4 block">A Virada de Chave</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8">
              Decisões, energia e presença <br />
              <span className="text-gold-gradient">mudam agora.</span>
            </h2>
            <p className="text-xl text-brand-cream/70 font-light max-w-2xl mx-auto mb-12">
              Quando você acessa seus recursos internos, você deixa de ser refém das circunstâncias 
              e passa a ser o arquiteto da sua realidade.
            </p>
            <button className="border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-deep font-bold px-10 py-4 rounded-lg transition-all duration-300">
              QUERO VIVER ESSA TRANSFORMAÇÃO
            </button>
          </motion.div>
        </div>
      </section>

      {/* A Imersão Section */}
      <section id="imersao" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <div className="premium-card bg-brand-navy/60 p-8 md:p-16 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 blur-[80px] -mr-32 -mt-32 rounded-full" />
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <motion.div {...fadeIn}>
                <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                  Imersão <br /> 
                  <span className="text-brand-gold">Eu Vencedor</span>
                </h2>
                <p className="text-lg text-brand-cream/80 mb-8 leading-relaxed">
                  Uma experiência presencial desenhada para ativar os pilares que sustentam uma vida próspera, 
                  consciente e protagonista. Não é apenas conteúdo, é ativação imediata.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="flex items-center gap-3">
                    <Calendar className="text-brand-gold w-6 h-6" />
                    <span className="text-sm font-medium">Experiência Presencial</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="text-brand-gold w-6 h-6" />
                    <span className="text-sm font-medium">Ativação de Recursos</span>
                  </div>
                </div>
                <button className="gold-gradient text-brand-deep font-bold w-full md:w-auto px-12 py-4 rounded-lg shadow-xl hover:scale-105 transition-all">
                  QUERO MINHA VAGA
                </button>
              </motion.div>
              <div className="relative">
                 <div className="rounded-xl overflow-hidden glass-morphism border border-brand-gold/20 rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="tatiane1.png" 
                      alt="Tatiane - Especialista" 
                      className="w-full h-auto object-cover"
                      referrerPolicy="no-referrer"
                    />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Os Recursos Trabalhados Section */}
      <section className="py-24 px-6 bg-brand-deep">
        <div className="container mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Os Recursos Inabaláveis</h2>
            <p className="text-brand-cream/50">O que você vai ativar e dominar durante a imersão</p>
          </motion.div>
          
          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: <Target />, title: "Protagonismo", desc: "Assuma o controle total dos seus resultados." },
              { icon: <Eye />, title: "Clareza", desc: "Enxergue o caminho com precisão cirúrgica." },
              { icon: <Star />, title: "Presença", desc: "Domine sua energia e impacto no agora." },
              { icon: <LinkIcon />, title: "Alinhamento", desc: "Reconecte seus valores às suas ações." },
              { icon: <TrendingUp />, title: "Prosperidade", desc: "Acesse a mentalidade que atrai abundância." },
              { icon: <History />, title: "Ressignificação", desc: "Transforme pesos passados em alavancas." },
              { icon: <PlayCircle />, title: "Ação Consciente", desc: "Saia do automático e decida com direção." },
              { icon: <CheckCircle2 />, title: "Liderança", desc: "Influencie e conduza com autoridade interna." }
            ].map((resource, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                className="premium-card p-8 hover:border-brand-gold transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold mb-6 group-hover:scale-110 transition-transform">
                  {resource.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{resource.title}</h4>
                <p className="text-brand-cream/60 text-sm leading-relaxed">{resource.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Treinadores Section */}
      <section className="py-24 px-6 bg-brand-navy/20 relative overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Seus Guias na Jornada</h2>
            <p className="text-brand-gold italic">Experiência, Autoridade e Resultados Reais</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Treinador 1 */}
            <motion.div {...fadeIn} className="premium-card flex flex-col items-center text-center p-8">
              <div className="w-48 h-48 rounded-full border-4 border-brand-gold/30 p-2 mb-8 overflow-hidden">
                <img src="fabian2.png" alt="Fabian" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Fabian</h3>
              <p className="text-brand-cream/70 text-sm leading-relaxed">
                Especialista em performance e ativação de recursos internos, Fabian tem guiado centenas de líderes 
                a desbloquearem seu verdadeiro potencial através de metodologias práticas e profundas.
              </p>
            </motion.div>

            {/* Treinador 2 */}
            <motion.div {...fadeIn} className="premium-card flex flex-col items-center text-center p-8">
              <div className="w-48 h-48 rounded-full border-4 border-brand-gold/30 p-2 mb-8 overflow-hidden">
                <img src="tatiane1.png" alt="Tatiane" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Tatiane</h3>
              <p className="text-brand-cream/70 text-sm leading-relaxed">
                Referência em mentalidade consciente e ressignificação emocional, Tatiane auxilia no alinhamento 
                interno necessário para sustentar uma prosperidade duradoura e uma vida com propósito.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bônus / Trilhas Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Vantagens Exclusivas</h2>
            <div className="w-20 h-1 bg-brand-gold mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-6">
            {[
              { icon: <Lock className="w-6 h-6" />, title: "Trilha de Preparação", content: "Acesso imediato a conteúdos exclusivos para preparar seu mindset antes da imersão." },
              { icon: <Users className="w-6 h-6" />, title: "Comunidade Eu Vencedor", content: "Faça parte de um grupo seleto de pessoas alinhadas com o mesmo propósito de crescimento." },
              { icon: <Award className="w-6 h-6" />, title: "Certificação de Alta Performance", content: "Ao final da experiência, receba seu selo de conclusão assinado pelos mentores." }
            ].map((bonus, i) => (
              <motion.div 
                key={i} 
                {...fadeIn} 
                className="premium-card p-6 flex flex-col sm:flex-row items-center gap-6 group hover:translate-x-2 transition-transform"
              >
                <div className="w-16 h-16 rounded-xl bg-brand-gold flex items-center justify-center text-brand-deep flex-shrink-0 shadow-[0_0_15px_rgba(216,169,75,0.3)]">
                  {bonus.icon}
                </div>
                <div className="text-center sm:text-left">
                  <h4 className="text-xl font-bold text-brand-gold-light mb-1">{bonus.title}</h4>
                  <p className="text-brand-cream/60">{bonus.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investimento e CTA Section */}
      <section className="py-24 px-6 bg-brand-blue-accent/30 relative">
        <div className="container mx-auto text-center relative z-10">
          <motion.div {...fadeIn} className="max-w-2xl mx-auto premium-card p-12 border-brand-gold shadow-[0_0_50px_rgba(216,169,75,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 bg-brand-gold/10 text-brand-gold text-xs font-bold uppercase tracking-widest rounded-bl-xl">
              Oferta Limitada
            </div>
            <h2 className="text-4xl font-serif mb-4">Escolha seu Próximo Nível</h2>
            <p className="text-brand-cream/70 mb-8 italic">
              Entre agora e comece a acessar a versão que já existe dentro de você.
            </p>
            
            <div className="mb-10">
              <p className="text-brand-gold-glow text-sm font-bold uppercase mb-2">Investimento</p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-2xl text-brand-cream/50 line-through">R$ 2.497</span>
                <span className="text-5xl font-bold text-white tracking-tight">R$ 1.297</span>
              </div>
              <p className="text-brand-gold text-lg font-medium">12x de R$ 126,35</p>
            </div>

            <button className="gold-gradient text-brand-deep font-black text-xl px-12 py-6 rounded-xl w-full shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all mb-6">
              GARANTIR MINHA VAGA AGORA
            </button>
            <div className="flex items-center justify-center gap-2 text-brand-cream/40 text-sm">
              <Lock className="w-4 h-4" /> Pagamento 100% Seguro via Criptografia
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-brand-gold/10 text-center">
        <div className="container mx-auto">
          <h3 className="text-2xl font-serif font-bold text-brand-gold mb-6">EU VENCEDOR</h3>
          <p className="text-brand-cream/30 text-sm mb-6">
             © 2026 Imersão Eu Vencedor. Todos os direitos reservados.
          </p>
          <div className="flex justify-center gap-8 text-brand-cream/50 text-xs">
            <a href="#" className="hover:text-brand-gold transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
