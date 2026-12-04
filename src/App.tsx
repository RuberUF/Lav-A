/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { FaqSection } from './components/FaqSection';
import { LocationMapSection } from './components/LocationMapSection';
import { Navbar } from './components/Navbar';
import { PickupBookingSection } from './components/PickupBookingSection';
import { SafeImage } from './components/SafeImage';
import { ServicesSection } from './components/ServicesSection';
import { BUSINESS_INFO, CLIENT_SEGMENTS, DELIVERY_STEPS } from './data/services';

const SERVICE_TO_ITEM_MAP: Record<string, string> = {
  'lavado-agua': 'ropa-kilo',
  'lavado-seco': 'lavado-seco',
  planchado: 'planchado',
  'edredones-frazadas': 'edredon',
  'sabanas-cortinas': 'sabanas',
  maletas: 'maleta',
};

export default function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'ropa-kilo': 1,
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChangeQuantity = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const nextValue = Math.max(0, (prev[itemId] ?? 0) + delta);
      return { ...prev, [itemId]: nextValue };
    });
  };

  const handleSelectService = (serviceId: string) => {
    const targetItem = SERVICE_TO_ITEM_MAP[serviceId] ?? 'ropa-kilo';
    setQuantities((prev) => ({
      ...prev,
      [targetItem]: Math.max(1, (prev[targetItem] ?? 0) + 1),
    }));
    scrollToSection('solicitar');
  };

  const handleResetQuantities = () => {
    setQuantities({});
  };

  const heroWhatsappHref = `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
    'Hola Lavandería ARNY, deseo consultar por sus servicios de lavado, precios y recojo a domicilio en Huaraz.'
  )}`;

  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onRequestPickup={() => scrollToSection('solicitar')} />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-5">
                  <span>Huaraz e Independencia</span>
                  <span aria-hidden="true">·</span>
                  <span>Delivery todos los días</span>
                  <span aria-hidden="true">·</span>
                  <span>Jr. Eleazar Guzmán Barrón #270</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-900 leading-[1.1] text-balance mb-5">
                  {BUSINESS_INFO.slogan}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                  {BUSINESS_INFO.subSlogan} Lavado al agua, al seco, planchado, edredones,
                  frazadas, sábanas, cortinas y maletas en toda la ciudad de Huaraz e
                  Independencia.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={heroWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Pedir por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection('solicitar')}
                    className="px-5 py-3 text-sm font-semibold text-sky-900 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Armar lista de servicios
                  </button>

                  <a
                    href={`tel:+51${BUSINESS_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-sky-700" />
                    <span>{BUSINESS_INFO.phoneFormatted}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <SafeImage
                    src="/src/assets/images/hero_laundry_arny_1796341613689.jpg"
                    alt="Interior luminoso de Lavandería ARNY con camisas blancas recién lavadas y lavadoras profesionales"
                    fallbackLabel="Lavandería ARNY en Huaraz"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4-column key highlights strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-slate-50 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="p-5">
                <p className="text-2xl font-bold text-slate-900 mb-1">Garantía de lavado</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Lavado independiente por cliente y cuidado especializado de cada prenda.
                </p>
              </div>
              <div className="p-5">
                <p className="text-2xl font-bold text-slate-900 tabular-nums mb-1">
                  Delivery gratis
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Recojo y entrega sin costo desde S/ {BUSINESS_INFO.deliveryThreshold} en lavado.
                </p>
              </div>
              <div className="p-5">
                <p className="text-2xl font-bold text-slate-900 mb-1">Lunes a domingo</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Atención todos los días en Independencia y Huaraz.
                </p>
              </div>
              <div className="p-5">
                <p className="text-2xl font-bold text-slate-900 mb-1">Pago al recibir</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Yape, transferencia BCP, efectivo o contraentrega en tu puerta.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Large Featured Visual Banner (Modernized Reference Flyer) */}
        <section className="py-12 bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-center">
              <SafeImage
                src="/src/assets/images/promo_banner_arny_1796342991697.jpg"
                alt="Camisa blanca impecable junto a ola de agua pura y lavadora moderna de Lavandería ARNY"
                fallbackLabel="Lavandería ARNY — Calidad y garantía para tus prendas"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-slate-900/15"
              />

              <div className="relative z-10 max-w-xl p-8 sm:p-12 text-white space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-200">
                  <span>Lavandería ARNY</span>
                  <span aria-hidden="true">·</span>
                  <span>Garantía de lavado</span>
                  <span aria-hidden="true">·</span>
                  <span>Todo Huaraz e Independencia</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-balance">
                  Calidad y garantía para tus prendas.
                </h2>

                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Recojo y entrega a domicilio en todo Huaraz. Lavado al agua por kilos, lavado al
                  seco, planchado, sábanas, edredones, cobertores, cortinas y hamacas.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <a
                    href={`${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
                      'Hola Lavandería ARNY, deseo solicitar recojo y entrega a domicilio en Huaraz.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Pedir recojo por WhatsApp</span>
                  </a>

                  <span className="text-xs sm:text-sm text-slate-200 font-medium tabular-nums">
                    {BUSINESS_INFO.address} · Cel. {BUSINESS_INFO.phoneFormatted}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Delivery & Audience Section */}
        <section id="delivery" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              <div className="lg:col-span-7">
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <SafeImage
                    src="/src/assets/images/service_delivery_huaraz_1796341615321.jpg"
                    alt="Prendas limpias y dobladas empacadas en bolsas de algodón listas para entrega a domicilio"
                    fallbackLabel="Delivery diario en Huaraz e Independencia"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-sm font-medium text-sky-700">
                  Recojo y entrega a domicilio
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Delivery gratis desde S/ {BUSINESS_INFO.deliveryThreshold} en lavado.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  No cargues bolsas ni edredones pesados por la ciudad. Pasamos por tu domicilio en
                  Independencia o Huaraz y te entregamos tu ropa limpia y doblada.
                </p>

                <div className="pt-4 border-t border-slate-200 space-y-2 text-sm text-slate-700">
                  <p className="font-semibold text-slate-900">Medios de pago:</p>
                  <p className="text-slate-600">
                    {BUSINESS_INFO.paymentMethods.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              {DELIVERY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-xl border border-slate-200 bg-slate-50"
                >
                  <p className="text-xs font-semibold text-sky-700 tabular-nums mb-2">
                    Paso {item.step}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Client segments in Huaraz */}
            <div className="pt-12 border-t border-slate-200">
              <div className="max-w-xl mb-8">
                <p className="text-sm font-medium text-sky-700 mb-1">Para tu casa o negocio</p>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                  Atendemos familias, estudiantes y hospedajes en Huaraz.
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CLIENT_SEGMENTS.map((segment) => (
                  <div
                    key={segment.title}
                    className="p-6 rounded-xl border border-slate-200 bg-white"
                  >
                    <h4 className="text-base font-semibold text-slate-900 mb-2">
                      {segment.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {segment.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Pickup Request -> Direct wa.me */}
        <PickupBookingSection
          quantities={quantities}
          onChangeQuantity={handleChangeQuantity}
          onResetQuantities={handleResetQuantities}
        />

        {/* Google Maps, How to Arrive, Coverage Zones & Social Media */}
        <LocationMapSection />

        {/* FAQs */}
        <FaqSection />
      </main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/logo_arny_emblem_1796342991324.jpg"
              alt="Logo de Lavandería ARNY"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-contain bg-white p-0.5 shrink-0"
            />
            <div>
              <p className="text-base font-bold text-white">{BUSINESS_INFO.name}</p>
              <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                {BUSINESS_INFO.address} · {BUSINESS_INFO.district} · Cel.{' '}
                {BUSINESS_INFO.phoneFormatted}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#servicios" className="hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#delivery" className="hover:text-white transition-colors">
              Delivery
            </a>
            <a href="#solicitar" className="hover:text-white transition-colors">
              Pedir recojo
            </a>
            <a href="#ubicacion" className="hover:text-white transition-colors">
              Cómo llegar
            </a>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href={BUSINESS_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
