"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DisciplinaService = void 0;
class DisciplinaService {
    constructor() {
        this.disciplinas = [];
    }
    adicionarDisciplina(disciplina) {
        this.disciplinas.push(disciplina);
    }
    listarDisciplinas() {
        return this.disciplinas;
    }
    buscarDisciplinaPorId(id) {
        return this.disciplinas.find(d => d.id === id);
    }
}
exports.DisciplinaService = DisciplinaService;
