// Importa a interface ou classe 'Disciplina' do caminho '../models/Disciplina'.
// Esta importação é crucial para garantir a tipagem correta dos dados manipulados pela classe.
import { Disciplina } from "../models/Disciplina";

// Define e exporta a classe 'DisciplinaService'.
// Classes de serviço são responsáveis pela lógica de negócio e manipulação do armazenamento de dados (neste caso, em memória).
export class DisciplinaService {
    // Declara uma propriedade privada chamada 'disciplinas'.
    // Esta propriedade funciona como o "banco de dados" temporário da aplicação,
    // armazenando um array (lista) de objetos do tipo 'Disciplina'.
    // O modificador 'private' encapsula os dados, limitando o acesso direto apenas aos métodos desta classe.
    private disciplinas: Disciplina[] = [];

    /**
     * Adiciona um novo objeto 'Disciplina' à lista interna.
     * @param disciplina O objeto Disciplina a ser inserido.
     */
    adicionarDisciplina(disciplina: Disciplina) {
        // Usa o método nativo 'push' do array para inserir o objeto 'disciplina' no final da lista 'this.disciplinas'.
        this.disciplinas.push(disciplina);
    }

    /**
     * Retorna a lista completa de todas as disciplinas armazenadas.
     * @returns Um array contendo todos os objetos Disciplina.
     */
    listarDisciplinas(): Disciplina[] {
        // Retorna a referência para o array privado 'disciplinas', permitindo o acesso à coleção completa.
        return this.disciplinas;
    }

    /**
     * Busca uma disciplina específica na lista usando seu ID exclusivo.
     * @param id O identificador numérico da disciplina a ser pesquisada.
     * @returns O objeto Disciplina correspondente se encontrado, ou 'undefined' se o ID não for localizado.
     */
    buscarDisciplinaPorId(id: number): Disciplina | undefined {
        // Utiliza o método 'find' do array. Este método percorre a lista e retorna
        // o PRIMEIRO elemento que satisfaz a função de teste fornecida (o predicado).
        // A condição é: a propriedade 'id' da disciplina ('d') deve ser estritamente igual ao 'id' fornecido.
        // O tipo de retorno 'Disciplina | undefined' reflete o comportamento do 'find' do JavaScript/TypeScript.
        return this.disciplinas.find(d => d.id === id);
    }
}