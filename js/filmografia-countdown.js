export function inicializarCuentaRegresivaFilmografia() {
  const reloj = document.querySelector('[data-film-countdown]');
  const valores = reloj?.querySelector('[data-countdown-values]');

  if (!reloj || !valores) {
    return;
  }

  const estreno = Date.parse(reloj.getAttribute('datetime'));
  const unidades = {
    dias: reloj.querySelector('[data-countdown-days]'),
    horas: reloj.querySelector('[data-countdown-hours]'),
    minutos: reloj.querySelector('[data-countdown-minutes]'),
    segundos: reloj.querySelector('[data-countdown-seconds]'),
  };

  if (!Number.isFinite(estreno) || Object.values(unidades).some((unidad) => !unidad)) {
    return;
  }

  let intervalo;
  const actualizar = () => {
    const restante = Math.max(0, estreno - Date.now());
    const totalSegundos = Math.floor(restante / 1000);
    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    unidades.dias.textContent = String(dias).padStart(2, '0');
    unidades.horas.textContent = String(horas).padStart(2, '0');
    unidades.minutos.textContent = String(minutos).padStart(2, '0');
    unidades.segundos.textContent = String(segundos).padStart(2, '0');

    if (restante === 0) {
      reloj.hidden = true;
      window.clearInterval(intervalo);
    }
  };

  actualizar();
  if (Date.now() < estreno) {
    intervalo = window.setInterval(actualizar, 1000);
  }
}
