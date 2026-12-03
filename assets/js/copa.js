// Copa Navidad: datos del panel → Copa Navidad (sitio.copa). Equipos inscritos con escudo, cupos, datos y premios.
'use strict';
(() => {
  const { $, esc } = SP;
  const ESCUDO = 'assets/img/logos/seven-pro-league.png';
  const wa = `<svg width="20" height="20" fill="currentColor"${SP.ICON.wa.slice(4)}`;

  SP.cargar('sitio', () => {
    const c = SP.copa();
    if (!c) return; // apagada: app.js lleva al inicio
    const eq = SP.copaEquipos(c), cupos = +c.cupos || 0, libres = cupos ? Math.max(0, cupos - eq.length) : 0;
    const nombre = c.nombre || 'Copa Navidad';
    document.title = `${nombre} · Seven Pro League`;
    $('#c-crumb').textContent = nombre;
    $('#c-nombre').innerHTML = SP.copaTitulo(nombre, 'accent');
    $('#c-eyebrow').textContent = c.etiqueta || 'Próximo torneo';
    if (c.lema) $('#c-lema').textContent = c.lema;
    if (c.logo) $('#c-logo').src = c.logo;

    const stats = [[eq.length, eq.length === 1 ? 'Equipo inscrito' : 'Equipos inscritos']];
    if (cupos) stats.push([libres, libres === 1 ? 'Cupo libre' : 'Cupos libres']);
    if (c.inicio) stats.push([c.inicio, 'Arranca']);
    $('#c-stats').innerHTML = stats.map(([b, s]) => `<div><b>${esc(b)}</b><small>${esc(s)}</small></div>`).join('');

    const link = SP.copaWA(c), lleno = cupos && !libres;
    for (const id of ['#c-inscribir', '#c-inscribir-2']) {
      const a = $(id); a.href = link;
      a.innerHTML = `${id === '#c-inscribir' ? wa + ' ' : ''}${lleno ? 'Preguntar por cupo' : 'Inscribir mi equipo'}`;
    }
    $('#sumate').hidden = c.inscripciones === false;
    $('#c-inscribir').hidden = c.inscripciones === false;

    // barra de cupos
    $('#c-cupo').hidden = !cupos;
    if (cupos) {
      $('#c-cupo-i').style.transform = `scaleX(${Math.min(1, eq.length / cupos)})`;
      $('#c-cupo-txt').textContent = lleno ? `¡Cupos llenos! ${eq.length} equipos` : `${eq.length} de ${cupos} cupos · quedan ${libres}`;
    }

    // equipos + cupos libres (hasta 32 casillas vacías)
    const tarjetas = eq.map((e, i) => `<figure class="c-eq r" style="--d:${(i % 6) * .05}s">
        <div class="c-eq-esc"><img src="${esc(e.escudo || ESCUDO)}" alt="" loading="lazy"></div>
        <figcaption>${esc(e.nombre)}</figcaption></figure>`);
    const vacias = Array.from({ length: Math.min(libres, 32) }, (_, i) => `<a class="c-eq c-libre r" href="${esc(link)}" target="_blank" rel="noopener" style="--d:${((eq.length + i) % 6) * .05}s">
        <div class="c-eq-esc"><span>+</span></div><figcaption>Cupo libre</figcaption></a>`);
    $('#c-equipos').innerHTML = tarjetas.length || vacias.length ? [...tarjetas, ...vacias].join('')
      : `<div class="c-vacio r"><b>🎄 Inscripciones abiertas</b><p>Todavía no hay equipos confirmados. ¡Sé el primero en entrar!</p></div>`;
    $('#eq-nota').textContent = eq.length ? 'Cada equipo que se inscribe aparece aquí con su escudo.' : 'Aquí van apareciendo los equipos a medida que se inscriben.';

    // datos y premios
    const datos = [['📅', 'Inicio', c.inicio], ['📍', 'Lugar', c.lugar], ['⚽', 'Formato', c.formato], ['💵', 'Inscripción', c.valor]].filter(d => d[2]);
    const premios = (c.premios || []).filter(Boolean);
    $('#info').hidden = !datos.length && !premios.length;
    $('#c-info').innerHTML = (datos.length ? `<div class="c-datos r">${datos.map(([i, t, v]) => `<div><span>${i}</span><small>${esc(t)}</small><b>${esc(v)}</b></div>`).join('')}</div>` : '')
      + (premios.length ? `<div class="c-premios r"><h3 class="display">Premios</h3><ol>${premios.map((p, i) => `<li><span class="display">${i + 1}</span>${esc(p)}</li>`).join('')}</ol></div>` : '');

    SP.revelar();
  });
})();
