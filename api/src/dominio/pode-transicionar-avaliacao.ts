import { EstadoAvaliacao } from '../contrato/avaliacao';

export function podeTransicionarAvaliacao(
  de: EstadoAvaliacao,
  para: EstadoAvaliacao,
): boolean {
  if (de === 'enviada' && para === 'em_avaliacao') {
    return true;
  }
  if (de === 'em_avaliacao' && para === 'aprovada') {
    return true;
  }
  if (de === 'em_avaliacao' && para === 'teste_indicado') {
    return true;
  }
  if (de === 'em_avaliacao' && para === 'ajustes_solicitados') {
    return true;
  }
  if (de === 'em_avaliacao' && para === 'recusada') {
    return true;
  }
  if (de === 'teste_indicado' && para === 'teste_registrado') {
    return true;
  }
  if (de === 'teste_registrado' && para === 'aprovada') {
    return true;
  }
  if (de === 'teste_registrado' && para === 'ajustes_solicitados') {
    return true;
  }
  return de === 'teste_registrado' && para === 'recusada';
}
