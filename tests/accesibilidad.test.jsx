import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import App from '../src/App.jsx';
import { SesionProvider } from '../src/context/SesionContext.jsx';
import { AvisoProvider } from '../src/context/AvisoContext.jsx';

const RUTAS = ['/', '/productos', '/empresas', '/educacion', '/nosotros', '/cuenta', '/carrito', '/contacto', '/no-existe'];

function pintar(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <SesionProvider><AvisoProvider><App /></AvisoProvider></SesionProvider>
    </MemoryRouter>
  );
}

async function auditar(contenedor) {
  // El contraste lo medimos aparte (jsdom no calcula estilos reales)
  const r = await axe.run(contenedor, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }, rules: { 'color-contrast': { enabled: false } } });
  return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
}

describe('Accesibilidad WCAG 2.1 AA (axe-core) por ruta', () => {
  for (const ruta of RUTAS) {
    it(`sin violaciones en ${ruta}`, async () => {
      const { container } = pintar(ruta);
      await waitFor(() => expect(container.querySelector('h1')).toBeTruthy());
      expect(await auditar(container)).toEqual([]);
      cleanup();
    });
  }
});

describe('Formularios', () => {
  it('Contacto muestra errores, enfoca el primer campo inválido y oculta el RUC para hogares', async () => {
    pintar('/contacto');
    const enviar = await screen.findByRole('button', { name: /enviar consulta/i });
    fireEvent.click(enviar);
    expect((await screen.findByRole('alert')).textContent).toMatch(/hay campos con errores/i);
    expect(document.activeElement.id).toBe('c-nombre');
    expect(screen.queryByLabelText(/RUC/i)).toBeNull();
    fireEvent.change(screen.getByLabelText(/tipo de cliente/i), { target: { value: 'empresa' } });
    expect(screen.getByLabelText(/RUC/i)).toBeTruthy();
    cleanup();
  });

  it('Contacto con datos válidos se envía y confirma', async () => {
    pintar('/contacto');
    const v = (l, valor) => fireEvent.change(screen.getByLabelText(l), { target: { value: valor } });
    await screen.findByLabelText(/nombres y apellidos/i);
    v(/nombres y apellidos/i, 'Ana Soto Rojas'); v(/celular/i, '987654321'); v(/correo/i, 'ana@example.test');
    v(/tipo de cliente/i, 'hogar'); v(/mensaje/i, 'Quiero cotizar bidones para mi casa.');
    fireEvent.click(screen.getByLabelText(/acepto el tratamiento/i));
    fireEvent.click(screen.getByRole('button', { name: /enviar consulta/i }));
    expect(await screen.findByText(/recibimos tu consulta/i, {}, { timeout: 3000 })).toBeTruthy();
    cleanup();
  });

  it('Login rechaza correo inválido', async () => {
    pintar('/cuenta');
    fireEvent.change(await screen.findByLabelText(/correo electrónico/i), { target: { value: 'demo@' } });
    fireEvent.blur(screen.getByLabelText(/correo electrónico/i));
    expect(await screen.findByText(/correo válido/i)).toBeTruthy();
    cleanup();
  });
});
