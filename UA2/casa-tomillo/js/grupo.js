// grupo.js - controlador

const controlador = new ControladorGrupo(
  new Grupo("Masa madre"),
  new VistaGrupo(),
);

controlador.inscribir("Marta Solís", 3);
controlador.inscribir("Jorge Vega", 4);
controlador.inscribir("Elena Ruiz", 2);
controlador.actualizar();
