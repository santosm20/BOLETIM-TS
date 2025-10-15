"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotaService = void 0;
class NotaService {
    constructor() {
        this.notas = [];
    }
    registrarNota(aluno, disciplina, valor) {
        this.notas.push({ aluno, disciplina, valor });
    }
    listarNotasPorAluno(aluno) {
        return this.notas.filter(n => n.aluno.id === aluno.id);
    }
    calcularMediaAluno(aluno) {
        const notasAluno = this.listarNotasPorAluno(aluno).map(n => n.valor);
        const soma = notasAluno.reduce((acc, val) => acc + val, 0);
        return notasAluno.length > 0 ? soma / notasAluno.length : 0;
    }
    verificarAprovacao(aluno) {
        return this.calcularMediaAluno(aluno) >= 7;
    }
}
exports.NotaService = NotaService;
