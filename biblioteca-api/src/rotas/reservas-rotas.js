import * as controlador from '../controladores/reservas-controlador.js';

export const rotasReservas = [
  { metodo: 'GET', padrao: /^\/reservas$/, manipulador: controlador.listar },
  { metodo: 'GET', padrao: /^\/reservas\/(?<id>[^/]+)$/, manipulador: controlador.buscarPorId },
  { metodo: 'POST', padrao: /^\/reservas$/, manipulador: controlador.criar },
  { metodo: 'DELETE', padrao: /^\/reservas\/(?<id>[^/]+)$/, manipulador: controlador.remover },
];
