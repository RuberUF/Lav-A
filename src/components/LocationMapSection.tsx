import { ExternalLink, MapPin, Navigation, Phone, Share2, Truck } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, HOW_TO_ARRIVE, HUARAZ_ZONES } from '../data/services';

export function LocationMapSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.phoneRaw);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section id="ubicacion" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-sky-700 mb-2">
            Ubicación en {BUSINESS_INFO.cityRegion}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-3">
            Cómo llegar a nuestro local y zonas de reparto en Huaraz.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Operamos en toda la ciudad de Huaraz y el distrito de Independencia. Puedes dejar tu
            ropa directamente en el local o pedir recojo a domicilio todos los días.
          </p>
        </div>

        {/* Map Embed + Directions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-7 flex flex-col border border-slate-200 rounded-xl overflow-hidden bg-slate-100">
            <iframe
              title="Mapa de ubicación de Lavandería ARNY en Jr. Eleazar Guzmán Barrón 270, Independencia, Huaraz"
              src="https://maps.google.com/maps?q=Jr.%20Eleazar%20Guzman%20Barron%20270,%20Independencia,%20Huaraz,%20Peru&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[340px] lg:h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-700">
                {BUSINESS_INFO.address} · {BUSINESS_INFO.district}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={BUSINESS_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:underline"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Cómo llegar</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-sky-800 mb-3">
                <MapPin className="w-5 h-5" />
                <h3 className="text-lg font-semibold text-slate-900">Cómo llegar al local</h3>
              </div>

              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {HOW_TO_ARRIVE.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="text-xs font-semibold text-sky-700 tabular-nums mt-1">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-3">
              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Trazar ruta en Google Maps</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:+51${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-700" />
                  <span>{BUSINESS_INFO.phoneFormatted}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors cursor-pointer"
                >
                  <span>{copiedPhone ? 'Número copiado' : 'Copiar número'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coverage Zones in Huaraz & Social Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {HUARAZ_ZONES.map((zone) => (
              <div
                key={zone.district}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Truck className="w-4 h-4 text-sky-700" />
                  <h3 className="text-base font-semibold text-slate-900">{zone.district}</h3>
                </div>
                <p className="text-xs text-slate-500 mb-3">
                  Recojo y entrega gratis desde S/ {BUSINESS_INFO.deliveryThreshold}:
                </p>
                <ul className="grid grid-cols-1 gap-1.5 text-sm text-slate-700">
                  {zone.areas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="text-sky-700" aria-hidden="true">
                        —
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Redes Sociales */}
          <div className="lg:col-span-4 p-6 rounded-xl border border-slate-200 bg-slate-900 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sky-300 mb-3">
                <Share2 className="w-4 h-4" />
                <span className="text-xs font-medium">Redes y contacto directo</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Síguenos en nuestras redes oficiales
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Compartimos novedades, horarios de atención y comunicados diarios en nuestra página
                oficial de Facebook y por WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors"
              >
                <span>Facebook · Lavandería ARNY</span>
                <ExternalLink className="w-4 h-4 text-slate-600" />
              </a>
              <a
                href={BUSINESS_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors tabular-nums"
              >
                <span>WhatsApp · {BUSINESS_INFO.phoneFormatted}</span>
                <ExternalLink className="w-4 h-4 text-emerald-100" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
