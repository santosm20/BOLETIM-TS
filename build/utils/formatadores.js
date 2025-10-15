"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatarNota = formatarNota;
exports.formatarStatus = formatarStatus;
exports.exibirCabecalho = exibirCabecalho;
exports.linhaSeparadora = linhaSeparadora;
exports.salvarBoletimCSV = salvarBoletimCSV;
const fs_1 = __importDefault(require("fs"));
// Funções já existentes
function formatarNota(nota) {
    return nota.toFixed(2);
}
function formatarStatus(aprovado) {
    return aprovado ? "APROVADO ✅" : "REPROVADO ❌";
}
function exibirCabecalho(nomeAluno) {
    console.log("==================================");
    console.log(`Boletim do aluno: ${nomeAluno}`);
    console.log("==================================");
}
function linhaSeparadora() {
    console.log("----------------------------------");
}
// NOVA FUNÇÃO: salva boletim em CSV
function salvarBoletimCSV(aluno, media, situacao) {
    const caminho = "src/boletim.csv";
    const cabecalho = "Nome,Matéria,Notas,Média,Situação\n";
    const linha = `${aluno.nome},${aluno.materia},"${aluno.notas.join(" - ")}",${media.toFixed(2)},${situacao}\n`;
    if (!fs_1.default.existsSync(caminho)) {
        fs_1.default.writeFileSync(caminho, cabecalho + linha, "utf-8");
    }
    else {
        fs_1.default.appendFileSync(caminho, linha, "utf-8");
    }
}
