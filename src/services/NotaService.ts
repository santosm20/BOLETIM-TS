// Importa a interface ou classe 'Nota' do caminho relativo "../models/Notas".
// Define a estrutura esperada para um registro de nota (provavelmente com aluno, disciplina e valor).
import { Nota } from "../models/Notas";
// Importa a interface ou classe 'Aluno' do caminho relativo "../models/Aluno".
// Utilizada para tipar os objetos Aluno e acessar suas propriedades (como 'id').
import { Aluno } from "../models/Aluno";

// Define e exporta a classe 'NotaService', que contém a lógica de negócio para notas.
export class NotaService {
    // Declara uma propriedade privada 'notas', que armazena todos os registros de notas.
    // Atua como um repositório em memória, mantendo uma lista de objetos do tipo 'Nota'.
    private notas: Nota[] = [];

    /**
     * Registra uma nova nota associada a um aluno e uma disciplina.
     * @param aluno O objeto Aluno a quem a nota pertence.
     * @param disciplina O objeto Disciplina ao qual a nota se refere (o tipo 'any' sugere que a estrutura não foi totalmente tipada aqui).
     * @param valor O valor numérico da nota.
     */
    registrarNota(aluno: Aluno, disciplina: any, valor: number) {
        // Cria um novo objeto do tipo 'Nota' com as informações fornecidas e o adiciona ao array 'this.notas'.
        this.notas.push({ aluno, disciplina, valor });
    }

    /**
     * Filtra e retorna todos os registros de notas que pertencem a um aluno específico.
     * @param aluno O objeto Aluno para o qual as notas serão buscadas.
     * @returns Um array de objetos Nota do aluno.
     */
    listarNotasPorAluno(aluno: Aluno): Nota[] {
        // Usa o método 'filter' para criar um novo array contendo apenas as notas
        // onde o 'id' do aluno na nota ('n.aluno.id') é estritamente igual ao 'id' do aluno fornecido ('aluno.id').
        return this.notas.filter(n => n.aluno.id === aluno.id);
    }

    /**
     * Calcula a média aritmética de todas as notas registradas para um aluno.
     * @param aluno O objeto Aluno para o qual a média será calculada.
     * @returns A média calculada, ou 0 se o aluno não tiver notas registradas.
     */
    calcularMediaAluno(aluno: Aluno): number {
        // 1. Obtém as notas do aluno e extrai apenas o valor ('valor') de cada nota.
        const notasAluno = this.listarNotasPorAluno(aluno).map(n => n.valor);
        
        // 2. Calcula a soma de todos os valores das notas.
        // Usa 'reduce' para acumular a soma, começando com o valor inicial 0.
        const soma = notasAluno.reduce((acc, val) => acc + val, 0);
        
        // 3. Verifica se há notas. Se houver, calcula e retorna a média (soma / quantidade de notas).
        // Caso contrário (para evitar divisão por zero), retorna 0.
        return notasAluno.length > 0 ? soma / notasAluno.length : 0;
    }

    /**
     * Verifica se o aluno foi aprovado com base em sua média.
     * A regra de aprovação definida é ter uma média maior ou igual a 7.
     * @param aluno O objeto Aluno a ser verificado.
     * @returns Um booleano: true se a média for >= 7, false caso contrário.
     */
    verificarAprovacao(aluno: Aluno): boolean {
        // Chama 'calcularMediaAluno' e compara o resultado com o critério de aprovação (>= 7).
        return this.calcularMediaAluno(aluno) >= 7;
    }
}