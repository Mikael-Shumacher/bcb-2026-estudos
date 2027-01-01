import { Difficulty, SubjectId } from '../types';

/**
 * Seed de questão dos cadernos inéditos IPREV-MA (FCC), no mesmo formato
 * dos cadernos inéditos do IBGE (ibgeSim*.ts): disciplina, tópico real do
 * programa IPREV (87 tópicos), dificuldade, enunciado contextualizado com
 * comando em parágrafo próprio, 5 alternativas paralelas, índice do
 * gabarito e explicação comentada nomeando a pegadinha.
 */
export type IprevSimSeed = [
  SubjectId,
  string,
  Difficulty,
  string,
  [string, string, string, string, string],
  number,
  string,
];
