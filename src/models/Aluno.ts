// Exporta a definição da interface 'Aluno' para que ela possa ser utilizada em outros módulos (arquivos).
// Interfaces definem contratos para a estrutura de objetos.
export interface Aluno {
    /**
     * Propriedade obrigatória: O identificador único do aluno.
     * Espera-se que seja um número inteiro.
     */
    id: number;
    
    /**
     * Propriedade obrigatória: O nome completo do aluno.
     * Espera-se que seja uma string.
     */
    nome: string;
    
    /**
     * Propriedade opcional: A idade do aluno.
     * O '?' indica que essa propriedade pode ou não estar presente no objeto Aluno.
     * Se presente, deve ser um número.
     */
    idade?: number;
    
    /**
     * Propriedade opcional: A matrícula única do aluno.
     * O '?' indica que essa propriedade é opcional.
     * Se presente, deve ser uma string.
     */
    matricula?: string;
    
    /**
     * Propriedade obrigatória: A matéria principal (ou atual) do aluno.
     * Espera-se que seja uma string.
     */
    materia: string;
    
    /**
     * Propriedade obrigatória: Um array de números representando as notas obtidas pelo aluno.
     * O comentário de linha dupla indica que este array deve ser sempre inicializado 
     * (ou seja, deve estar presente no objeto, podendo ser um array vazio: `[]`).
     */
    notas: number[]; 
}