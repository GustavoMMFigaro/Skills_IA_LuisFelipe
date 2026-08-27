import * as repositorio from '../repositorios/livros-repositorio.js';
import { dadosInvalidos, naoEncontrado } from '../comum/erros.js';

const CAMPOS_OBRIGATORIOS = ['titulo', 'autor', 'ano'];

function validar(dados) {
  for (const campo of CAMPOS_OBRIGATORIOS) {
    const valor = dados[campo];
    if (valor === undefined || valor === null || valor === '') {
      throw dadosInvalidos(`O campo "${campo}" é obrigatório.`);
    }
  }
  if (!Number.isInteger(dados.ano)) {
    throw dadosInvalidos('O campo "ano" precisa ser um número inteiro.');
  }
}

function exigirExistente(id) {
  const livro = repositorio.buscarPorId(id);
  if (!livro) {
    throw naoEncontrado(`Não existe livro com o identificador "${id}".`);
  }
  return livro;
}

export function listar({ autor, pagina, tamanho } = {}) {
  let livros = repositorio.listar();
  if (autor) {
    const procurado = autor.toLowerCase();
    livros = livros.filter((livro) => livro.autor.toLowerCase().includes(procurado));
  }

  livros.sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));

  const numPagina = Number.isInteger(Number(pagina)) && Number(pagina) > 0 ? Number(pagina) : 1;
  const tetoTamanho = 100;
  let numTamanho = Number.isInteger(Number(tamanho)) && Number(tamanho) > 0 ? Number(tamanho) : 10;
  if (numTamanho > tetoTamanho) {
    numTamanho = tetoTamanho;
  }

  const total = livros.length;
  const totalDePaginas = Math.ceil(total / numTamanho) || 1;

  const inicio = (numPagina - 1) * numTamanho;
  const fim = inicio + numTamanho;
  const itens = livros.slice(inicio, fim);

  return {
    livros: itens,
    total,
    pagina: numPagina,
    tamanho: numTamanho,
    totalDePaginas,
  };
}

export function buscarPorId(id) {
  return exigirExistente(id);
}

export function criar(dados) {
  validar(dados);
  return repositorio.inserir(dados);
}

export function atualizar(id, dados) {
  const atual = exigirExistente(id);
  validar(dados);
  return repositorio.substituir(id, {
    ...atual,
    titulo: dados.titulo,
    autor: dados.autor,
    ano: dados.ano,
    capa_url: dados.capa_url ?? atual.capa_url ?? null,
  });
}

export function remover(id) {
  exigirExistente(id);
  repositorio.remover(id);
}
