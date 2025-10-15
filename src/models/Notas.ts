// Importa a interface 'Aluno' do arquivo local "./Aluno". 
// A interface 'Nota' fará referência a um objeto completo do tipo Aluno.
import { Aluno } from "./Aluno";
// Importa a interface 'Disciplina' do arquivo local "./Disciplina".
// A interface 'Nota' fará referência a um objeto completo do tipo Disciplina.
import { Disciplina } from "./Disciplina";

// Define e exporta a interface 'Nota'. 
// Esta interface representa um registro individual de nota.
export interface Nota {
    /**
     * Propriedade obrigatória: O objeto Aluno ao qual esta nota está vinculada.
     * Deve ser um objeto que adere à estrutura definida pela interface Aluno.
     */
    aluno: Aluno;
    
    /**
     * Propriedade obrigatória: O objeto Disciplina ao qual esta nota se refere.
     * Deve ser um objeto que adere à estrutura definida pela interface Disciplina.
     */
    disciplina: Disciplina;
    
    /**
     * Propriedade obrigatória: O valor numérico da nota obtida.
     * Deve ser um número (ex: 7.5, 10, 4.2).
     */
    valor: number;
}