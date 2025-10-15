// Exporta a definição da interface 'Disciplina' para que possa ser importada e utilizada em outros arquivos (módulos) do projeto.
export interface Disciplina {
    /**
     * Propriedade obrigatória: O identificador único da disciplina.
     * Deve ser um número (id) para facilitar a busca e referência.
     */
    id: number;
    
    /**
     * Propriedade obrigatória: O nome da disciplina (ex: "Matemática", "Português").
     * Deve ser uma string.
     */
    nome: string;
    
    /**
     * Propriedade obrigatória: O nome do professor responsável por ministrar a disciplina.
     * Deve ser uma string.
     */
    professor: string;
}