// Importa a interface ou classe 'Aluno' do caminho '../models/Aluno'.
// Essa importação é essencial para tipar os dados que esta classe irá manipular.
import { Aluno } from "../models/Aluno";

// Define a classe 'AlunoService'.
// Classes de serviço (Service) são comuns em arquiteturas MVC/camadas e 
// são responsáveis por regras de negócio e manipulação de dados.
export class AlunoService {
    // Declara uma propriedade privada chamada 'alunos'.
    // Esta propriedade armazena um array (lista) de objetos do tipo 'Aluno'.
    // O modificador 'private' garante que a lista só pode ser acessada e modificada pelos métodos desta classe.
    private alunos: Aluno[] = [];

    /**
     * Adiciona um novo objeto 'Aluno' à lista interna.
     * @param aluno O objeto Aluno a ser adicionado.
     */
    adicionarAluno(aluno: Aluno) {
        // Usa o método 'push' do array para inserir o novo aluno no final da lista 'this.alunos'.
        this.alunos.push(aluno);
    }

    /**
     * Retorna a lista completa de todos os alunos armazenados.
     * @returns Um array de objetos Aluno.
     */
    listarAlunos(): Aluno[] {
        // Retorna a referência para o array privado 'alunos'.
        return this.alunos;
    }

    /**
     * Busca um aluno específico na lista usando sua matrícula como critério.
     * @param matricula A matrícula (string) a ser pesquisada.
     * @returns O objeto Aluno correspondente se encontrado, ou 'undefined' se não for encontrado.
     */
    buscarAlunoPorMatricula(matricula: string): Aluno | undefined {
        // Usa o método 'find' do array. Este método itera sobre a lista
        // e retorna o PRIMEIRO elemento que satisfaz a condição.
        // A condição é: a propriedade 'matricula' do aluno ('a') deve ser estritamente igual à 'matricula' fornecida.
        // Se nenhum aluno for encontrado, 'find' retorna 'undefined', que é refletido no tipo de retorno.
        return this.alunos.find(a => a.matricula === matricula);
    }
}