import { formatoSoles } from '../services/api.js';
import CampoTexto from './CampoTexto.jsx';

/**
 * Campos de pago que cambian según el medio elegido.
 * Recibe "campo" (función del hook useFormulario) para no repetir value/onChange/onBlur.
 */
export default function CamposPago({ medio, campo, total }) {
  if (medio === 'tarjeta') {
    return (
      <div className="form-grid">
        <CampoTexto id="titular" label="Titular de la tarjeta" autoComplete="cc-name" placeholder="Como figura en la tarjeta" {...campo('titular')} />
        <CampoTexto id="numeroTarjeta" label="Número de tarjeta" inputMode="numeric" autoComplete="cc-number" maxLength={19}
                    placeholder="4242 4242 4242 4242" ayuda="Prueba: 4242 4242 4242 4242 (aprobada) · 4000 0000 0000 0002 (rechazada)." {...campo('numeroTarjeta')} />
        <CampoTexto id="vencimiento" label="Vencimiento" autoComplete="cc-exp" maxLength={5} placeholder="MM/AA" {...campo('vencimiento')} />
        <CampoTexto id="cvv" label="CVV" inputMode="numeric" autoComplete="cc-csc" maxLength={3} placeholder="123" {...campo('cvv')} />
      </div>
    );
  }

  if (medio === 'yape' || medio === 'plin') {
    const nombre = medio === 'yape' ? 'Yape' : 'Plin';
    return (
      <>
        <p className="nota-pago">
          Envía <strong>{formatoSoles(total)}</strong> por {nombre} al <strong>999 999 999</strong> (Muchic – Soto S.A.C.)
          e ingresa el código de aprobación que te muestra la app. <em>(Simulación: usa cualquier número de 6 dígitos.)</em>
        </p>
        <CampoTexto id="codigoPago" label="Código de aprobación" inputMode="numeric" maxLength={6} placeholder="6 dígitos" {...campo('codigoPago')} />
      </>
    );
  }

  if (medio === 'transferencia') {
    return (
      <>
        <p className="nota-pago">
          Transfiere <strong>{formatoSoles(total)}</strong> a la cuenta <strong>000-00000000-0-00</strong> (Muchic – Soto S.A.C.)
          e ingresa el número de operación. <em>(Simulación: usa cualquier número de 6 a 12 dígitos.)</em>
        </p>
        <CampoTexto id="operacion" label="Número de operación" inputMode="numeric" maxLength={12} placeholder="6 a 12 dígitos" {...campo('operacion')} />
      </>
    );
  }

  return <p className="ayuda">Elige un medio de pago para continuar.</p>;
}
