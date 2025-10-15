// Importa o módulo 'fs' (File System) nativo do Node.js, que permite a interação com o sistema de arquivos.
import fs from "fs";
// Importa a interface ou classe 'Aluno' do arquivo '../models/Aluno',
// que define a estrutura de dados esperada para um objeto Aluno (provavelmente contendo nome, notas, etc.).
import { Aluno } from "../models/Aluno";

// Funções já existentes

/**
 * Formata uma nota numérica para uma string com exatamente duas casas decimais.
 * @param nota O número da nota a ser formatada.
 * @returns A nota formatada como string (ex: "7.50").
 */
export function formatarNota(nota: number): string {
    // Utiliza o método toFixed(2) para garantir duas casas decimais.
    return nota.toFixed(2);
}

/**
 * Retorna uma string que representa o status de aprovação.
 * @param aprovado Um booleano indicando se o aluno foi aprovado (true) ou reprovado (false).
 * @returns A string "APROVADO " se true, ou "REPROVADO " se false.
 * (Nota: O espaço no final é mantido conforme o código original).
 */
export function formatarStatus(aprovado: boolean): string {
    // Usa um operador ternário para verificar o booleano 'aprovado'.
    return aprovado ? "APROVADO " : "REPROVADO ";
}

/**
 * Exibe um cabeçalho formatado no console para o boletim de um aluno específico.
 * @param nomeAluno O nome do aluno a ser exibido no cabeçalho.
 */
export function exibirCabecalho(nomeAluno: string) {
    // Exibe uma linha de separação.
    console.log("==================================");
    // Exibe o título do boletim com o nome do aluno, usando template literals.
    console.log(`Boletim do aluno: ${nomeAluno}`);
    // Exibe outra linha de separação.
    console.log("==================================");
}

/**
 * Exibe uma linha simples de separação no console.
 */
export function linhaSeparadora() {
    // Exibe a linha de traços.
    console.log("----------------------------------");
}

// NOVA FUNÇÃO: salva boletim em CSV

/**
 * Salva os dados de um boletim (aluno, média e situação) em um arquivo CSV.
 * O arquivo é criado se não existir, e o cabeçalho é adicionado;
 * se já existir, a nova linha de dados é apenas anexada.
 * @param aluno O objeto Aluno contendo nome, matéria e lista de notas.
 * @param media A média calculada do aluno.
 * @param situacao A string da situação (ex: "APROVADO ").
 */
export function salvarBoletimCSV(aluno: Aluno, media: number, situacao: string): void {
    // Define o caminho (path) completo para o arquivo CSV.
    const caminho = "src/boletim.csv";
    // Define a string do cabeçalho do arquivo CSV (com nomes de colunas separados por vírgula e quebra de linha).
    const cabecalho = "Nome,Matéria,Notas,Média,Situação\n";
    // Constrói a linha de dados para o CSV, usando template literals.
    // As notas são unidas por " - " e encapsuladas em aspas duplas, 
    // garantindo que a lista de notas não quebre a estrutura CSV baseada em vírgulas.
    // A média é formatada para duas casas decimais.
    const linha = `${aluno.nome},${aluno.materia},"${aluno.notas.join(" - ")}",${media.toFixed(2)},${situacao}\n`;

    // Verifica se o arquivo no 'caminho' especificado não existe.
    if (!fs.existsSync(caminho)) {
        // Se o arquivo não existir, ele é criado.
        // O conteúdo é o 'cabecalho' mais a 'linha' de dados.
        // 'utf-8' é especificado como a codificação.
        fs.writeFileSync(caminho, cabecalho + linha, "utf-8");
    } else {
        // Se o arquivo já existir, a nova 'linha' de dados é apenas anexada ao final.
        // 'utf-8' é especificado como a codificação.
        fs.appendFileSync(caminho, linha, "utf-8");
    }
}