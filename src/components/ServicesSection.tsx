import { useState } from 'react';
import { MessageSquare, Plus } from 'lucide-react';
import { BUSINESS_INFO, LAUNDRY_SERVICES, type ServiceCategory } from '../data/services';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const FILTER_TABS: { key: ServiceCategory; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'diario', label: 'Ropa diaria' },
  { key: 'hogar', label: 'Ropa de cama y hogar' },
  { key: 'especial', label: 'Delicados y maletas' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? LAUNDRY_SERVICES
      : LAUNDRY_SERVICES.filter((item) => item.category === activeCategory);

  const buildServiceWhatsappHref = (serviceName: string) =>
    `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
      `Hola Lavandería ARNY, quiero consultar por el servicio de: ${serviceName}.`
    )}`;

  return (
    <section id="servicios" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-sky-700 mb-2">¿Qué lavamos?</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Lavado al agua, al seco, planchado y prendas grandes.
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filtrar servicios por categoría"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two editorial photo spotlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <article className="group border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <SafeImage
                src="/src/assets/images/service_dry_cleaning_1796341614657.jpg"
                alt="Camisas recién planchadas, saco azul marino y cortinas en colgadores de madera"
                fallbackLabel="Lavado al seco y planchado profesional"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span>Lavado al seco y planchado</span>
                <span aria-hidden="true">·</span>
                <span>Ternos, camisas y cortinas</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Ropa de vestir y cortinas listas para usar
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cuidamos ternos, sacos, camisas y cortinas delicadas con planchado limpio y entrega
                en colgador para que lleguen sin arrugas.
              </p>
            </div>
          </article>

          <article className="group border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <SafeImage
                src="/src/assets/images/service_duvets_linens_1796341614448.jpg"
                alt="Pila de edredones blancos, frazadas de lana y sábanas de algodón recién lavadas"
                fallbackLabel="Edredones, cubrecamas, frazadas y sábanas"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span>Ropa de cama</span>
                <span aria-hidden="true">·</span>
                <span>Edredones, cubrecamas y frazadas</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Edredones y frazadas bien lavados y secos todo el año
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sabemos lo difícil que es secar ropa gruesa con el clima de Huaraz. En nuestro local
                lavamos y secamos por completo frazadas, cubrecamas y sábanas.
              </p>
            </div>
          </article>
        </div>

        {/* Service catalog list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span>{service.categoryLabel}</span>
                  <span className="tabular-nums">{service.turnaround}</span>
                </div>

                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {service.index}. {service.name}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.summary}</p>

                <ul className="space-y-1.5 text-sm text-slate-700 mb-6">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span className="text-sky-700 font-semibold" aria-hidden="true">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-sky-900 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar al pedido</span>
                </button>

                <a
                  href={buildServiceWhatsappHref(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
