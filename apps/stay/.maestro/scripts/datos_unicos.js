// Genera datos únicos por corrida para no chocar con ejecuciones anteriores.
const sufijo = String(Date.now());
output.sufijo = sufijo;
output.correo = 'stay.e2e.' + sufijo + '@mailinator.com';
output.contrasena = 'StayE2e!' + sufijo.slice(-4);
output.propiedad = 'E2E Propiedad ' + sufijo;
output.evento = 'E2E Evento ' + sufijo;
