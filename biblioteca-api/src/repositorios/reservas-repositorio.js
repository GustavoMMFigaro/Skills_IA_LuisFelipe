import { novoIdentificador } from '../comum/identificador.js';

const reservas = new Map();

export function listar() {
  return [...reservas.values()];
}

export function buscarPorId(id) {
  return reservas.get(id) ?? null;
}

export function inserir(dados) {
  const reserva = {
    id: novoIdentificador('res'),
    livro_id: dados.livro_id,
    leitor: dados.leitor,
    criadoEm: new Date().toISOString(),
  };
  reservas.set(reserva.id, reserva);
  return reserva;
}

export function remover(id) {
  return reservas.delete(id);
}

/** Usado apenas pelas verificações, para isolar um caso do outro. */
export function reiniciar() {
  reservas.clear();
}
