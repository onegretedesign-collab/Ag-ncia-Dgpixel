import { Code2, LayoutTemplate, Palette, SearchCheck, Smartphone } from 'lucide-react';

const SERVICES = [
  {
    title: 'Criação de Sites Institucionais',
    description:
      'Websites rápidos, responsivos e estruturados para transmitir autoridade e gerar oportunidades reais para a sua marca.',
    icon: Code2,
  },
  {
    title: 'Landing Pages de Alta Conversão',
    description:
      'Páginas estratégicas com foco em campanhas, captura qualificada de leads e apresentação clara da sua oferta.',
    icon: LayoutTemplate,
  },
  {
    title: 'Desenvolvimento de Aplicativos & Web Apps',
    description:
      'Sistemas sob medida, painéis administrativos e aplicativos web interativos pensados para escalar sua operação.',
    icon: Smartphone,
  },
  {
    title: 'Design UI/UX & Identidade Visual',
    description:
      'Interfaces modernas com leitura intuitiva, arquitetura visual consistente e experiência fluida em qualquer tela.',
    icon: Palette,
  },
  {
    title: 'Otimização & Presença no Google',
    description:
      'SEO técnico, carregamento veloz e configuração estratégica para sua empresa ser encontrada primeiro na busca local.',
    icon: SearchCheck,
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-sm font-bold text-[#D44700]">
                Nossos Serviços
              </h2>
              <span aria-hidden="true" className="h-[2px] w-12 rounded-full bg-[#FF6B1A]" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-3xl [text-wrap:balance]">
              Tecnologia e design unidos para transformar visitas em clientes
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525760]">
            Cada projeto é planejado sob medida com foco em velocidade, posicionamento visual e conversão direta.
          </p>
        </div>

        {/* 5 Clean Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex flex-col rounded-2xl border border-[#E6E8EC] bg-[#F7F8FA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B1A]/45 hover:bg-white hover:shadow-[0_14px_34px_-16px_rgba(11,11,14,0.16)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B0B0E] text-[#FF6B1A] shadow-sm transition-colors duration-200 group-hover:bg-[#FF6B1A] group-hover:text-[#08080A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-base font-bold leading-snug text-[#0B0B0E]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#525760]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
