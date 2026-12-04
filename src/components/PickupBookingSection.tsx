import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare, Minus, Plus } from 'lucide-react';
import { BUSINESS_INFO, PICKUP_ITEMS } from '../data/services';

interface PickupBookingSectionProps {
  quantities: Record<string, number>;
  onChangeQuantity: (id: string, delta: number) => void;
  onResetQuantities: () => void;
}

const TIME_SLOTS = [
  'Mañana (9:00 a. m. – 12:00 m.)',
  'Tarde (2:00 p. m. – 5:00 p. m.)',
  'Noche (5:30 p. m. – 8:00 p. m.)',
];

export function PickupBookingSection({
  quantities,
  onChangeQuantity,
  onResetQuantities,
}: PickupBookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [district, setDistrict] = useState<'Independencia' | 'Huaraz'>('Independencia');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<string>(BUSINESS_INFO.paymentMethods[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedItems = PICKUP_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0);
  const totalCount = selectedItems.reduce((sum, item) => sum + (quantities[item.id] ?? 0), 0);

  const whatsappMessage = [
    `Hola ${BUSINESS_INFO.name}, quiero pedir un servicio:`,
    '',
    selectedItems.length > 0
      ? 'Servicios seleccionados:\n' +
        selectedItems
          .map((item) => `- ${item.label}: ${quantities[item.id]} ${item.unit}`)
          .join('\n')
      : '- Consulta general sobre lavado y delivery',
    '',
    customerName.trim() ? `Nombre: ${customerName.trim()}` : null,
    `Distrito: ${district}`,
    address.trim() ? `Dirección: ${address.trim()}` : 'Dirección: (por confirmar)',
    phone.trim() ? `Celular: ${phone.trim()}` : null,
    `Horario de recojo: ${timeSlot}`,
    `Forma de pago: ${paymentMethod}`,
    notes.trim() ? `Nota: ${notes.trim()}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const whatsappHref = `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(whatsappMessage)}`;

  const allServicesHref = `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
    `Hola ${BUSINESS_INFO.name}, quiero cotizar y coordinar recojo para: lavado al agua por kilos, lavado al seco, planchado, edredones, cobertores, frazadas, sábanas, cortinas, hamacas o maletas.`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSelectAllServices = () => {
    PICKUP_ITEMS.forEach((item) => {
      if ((quantities[item.id] ?? 0) === 0) {
        onChangeQuantity(item.id, 1);
      }
    });
  };

  return (
    <section id="solicitar" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-700 mb-2">Pedido directo por WhatsApp</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-3">
              Arma tu lista y envíala directo a nuestro WhatsApp.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Selecciona uno o varios servicios, añade tu dirección en Independencia o Huaraz y
              te redirigimos directo al chat de WhatsApp ({BUSINESS_INFO.phoneFormatted}) con todo
              tu pedido listo. Delivery gratis desde S/ {BUSINESS_INFO.deliveryThreshold}.
            </p>
          </div>

          <a
            href={allServicesHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Consultar todos los servicios por WhatsApp</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: item selector */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">1. ¿Qué vamos a lavar?</h3>
                <p className="text-xs text-slate-500">
                  Puedes combinar varios servicios en un solo mensaje
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleSelectAllServices}
                  className="text-xs font-medium text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
                >
                  Marcar todos
                </button>
                {totalCount > 0 && (
                  <button
                    type="button"
                    onClick={onResetQuantities}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    Limpiar ({totalCount})
                  </button>
                )}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {PICKUP_ITEMS.map((item) => {
                const qty = quantities[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500">Unidad: {item.unit}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        aria-label={`Reducir cantidad de ${item.label}`}
                        onClick={() => onChangeQuantity(item.id, -1)}
                        disabled={qty === 0}
                        className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums text-slate-900">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Aumentar cantidad de ${item.label}`}
                        onClick={() => onChangeQuantity(item.id, 1)}
                        className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: address & live wa.me link */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 pb-4 border-b border-slate-200">
              2. Datos para el recojo (opcional si solo cotizas)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="customerName" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Tu nombre
                </label>
                <input
                  id="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. María Mendoza"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Tu celular
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ej. 920 042 793"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700 tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="district" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Distrito
                </label>
                <select
                  id="district"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value as 'Independencia' | 'Huaraz')}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                >
                  <option value="Independencia">Independencia</option>
                  <option value="Huaraz">Huaraz</option>
                </select>
              </div>

              <div>
                <label htmlFor="timeSlot" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Horario preferido
                </label>
                <select
                  id="timeSlot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="address" className="block text-xs font-medium text-slate-700 mb-1.5">
                Dirección y referencia
              </label>
              <input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ej. Av. Centenario 420, frente al parque..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                ¿Cómo prefieres pagar?
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BUSINESS_INFO.paymentMethods.map((method) => {
                  const active = paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-700 text-white border-sky-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                Indicaciones (opcional)
              </label>
              <textarea
                id="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Cuidar prenda delicada o llamar antes de pasar"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
              />
            </div>

            {/* Live preview + direct wa.me redirect */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-600">
                  Vista previa del mensaje que se abrirá en WhatsApp:
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              <pre className="p-3.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg whitespace-pre-wrap font-sans leading-relaxed max-h-40 overflow-y-auto">
                {whatsappMessage}
              </pre>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4" />
                <span>
                  Enviar pedido por WhatsApp ({totalCount}{' '}
                  {totalCount === 1 ? 'servicio' : 'servicios'})
                </span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
