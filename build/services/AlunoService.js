"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlunoService = void 0;
class AlunoService {
    constructor() {
        this.alunos = [];
    }
    adicionarAluno(aluno) {
        this.alunos.push(aluno);
    }
    listarAlunos() {
        return this.alunos;
    }
    buscarAlunoPorMatricula(matricula) {
        return this.alunos.find(a => a.matricula === matricula);
    }
}
exports.AlunoService = AlunoService;
