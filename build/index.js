"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AlunoService_js_1 = require("./services/AlunoService.js");
const DisciplinaService_1 = require("./services/DisciplinaService");
const NotaService_1 = require("./services/NotaService");
const formatadores_1 = require("./utils/formatadores");
// Instanciando serviços
const alunoService = new AlunoService_js_1.AlunoService();
const disciplinaService = new DisciplinaService_1.DisciplinaService();
const notaService = new NotaService_1.NotaService();
// --- Cadastro de alunos ---
const aluno1 = {
    id: 1,
    nome: "Micael Santos",
    idade: 24,
    matricula: "A001",
    materia: "Matemática",
    notas: [] // inicializa vazio
};
const aluno2 = {
    id: 2,
    nome: "Ana Oliveira",
    idade: 22,
    matricula: "A002",
    materia: "Física",
    notas: [] // inicializa vazio
};
alunoService.adicionarAluno(aluno1);
alunoService.adicionarAluno(aluno2);
// --- Cadastro de disciplinas ---
const matematica = { id: 1, nome: "Matemática", professor: "Carlos" };
const fisica = { id: 2, nome: "Física", professor: "Ricardo" };
disciplinaService.adicionarDisciplina(matematica);
disciplinaService.adicionarDisciplina(fisica);
// --- Registro de notas ---
notaService.registrarNota(aluno1, matematica, 8.5);
notaService.registrarNota(aluno1, fisica, 9.0);
notaService.registrarNota(aluno2, matematica, 6.0);
notaService.registrarNota(aluno2, fisica, 5.5);
// --- Exibição dos boletins ---
alunoService.listarAlunos().forEach(aluno => {
    const notasAluno = notaService.listarNotasPorAluno(aluno);
    const media = notaService.calcularMediaAluno(aluno);
    const aprovado = notaService.verificarAprovacao(aluno);
    (0, formatadores_1.exibirCabecalho)(aluno.nome);
    console.log(`Matrícula: ${aluno.matricula}`);
    console.log(`Idade: ${aluno.idade}`);
    (0, formatadores_1.linhaSeparadora)();
    notasAluno.forEach(n => {
        console.log(`Disciplina: ${n.disciplina.nome}`);
        console.log(`Professor: ${n.disciplina.professor}`);
        console.log(`Nota: ${(0, formatadores_1.formatarNota)(n.valor)}`);
        (0, formatadores_1.linhaSeparadora)();
    });
    console.log(`Média final: ${(0, formatadores_1.formatarNota)(media)}`);
    console.log(`Situação: ${(0, formatadores_1.formatarStatus)(aprovado)}\n`);
    // Salva no CSV
    (0, formatadores_1.salvarBoletimCSV)(aluno, media, (0, formatadores_1.formatarStatus)(aprovado));
});
