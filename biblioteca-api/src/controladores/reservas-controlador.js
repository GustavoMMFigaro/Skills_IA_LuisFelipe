import * as servico from '../servicos/reservas-servico.js';
import { enviarJson } from '../comum/respostas.js';

export function listar({ res }) {
  const reservas = servico.listar();
  enviarJson(res, 200, reservas);
}

export function buscarPorId({ res, parametros }) {
  enviarJson(res, 200, servico.buscarPorId(parametros.id));
}

export function criar({ res, corpo }) {
  enviarJson(res, 201, servico.criar(corpo));
}

export function remover({ res, parametros }) {
  servico.remover(parametros.id);
  enviarJson(res, 204, null);
}
