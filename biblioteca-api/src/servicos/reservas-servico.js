import * as repositorio from '../repositorios/reservas-repositorio.js';
import { dadosInvalidos, naoEncontrado } from '../comum/erros.js';

const CAMPOS_OBRIGATORIOS = ['livro_id', 'leitor'];

function validar(dados) {
  for (const campo of CAMPOS_OBRIGATORIOS) {
    const valor = dados[campo];
    if (valor === undefined || valor === null || valor === '') {
      throw dadosInvalidos(`O campo "${campo}" é obrigatório.`);
    }
  }
}

function exigirExistente(id) {
  const reserva = repositorio.buscarPorId(id);
  if (!reserva) {
    throw naoEncontrado(`Não existe reserva com o identificador "${id}".`);
  }
  return reserva;
}

export function listar() {
  return repositorio.listar();
}

export function buscarPorId(id) {
  return exigirExistente(id);
}

export function criar(dados) {
  validar(dados);
  return repositorio.inserir(dados);
}

export function remover(id) {
  exigirExistente(id);
  repositorio.remover(id);
}
