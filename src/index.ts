//MICAEL DOMINGOS DOS SANTOS RA: 2511376

// Importando serviços que lidam com operações relacionadas a alunos, disciplinas e notas
import { AlunoService } from './services/AlunoService.js'
import { DisciplinaService } from "./services/DisciplinaService";
import { NotaService } from "./services/NotaService";

// Importando funções utilitárias para formatar e salvar boletins
import { salvarBoletimCSV, formatarNota, formatarStatus, exibirCabecalho, linhaSeparadora } from "./utils/formatadores";

// Importando os modelos de dados Aluno e Disciplina
import { Aluno } from "./models/Aluno";
import { Disciplina } from "./models/Disciplina";

// --- Instanciando os serviços ---
// Cada serviço encapsula operações relacionadas: alunos, disciplinas e notas
const alunoService = new AlunoService();
const disciplinaService = new DisciplinaService();
const notaService = new NotaService();

// --- Cadastro de alunos ---
// Criando objetos do tipo Aluno com informações básicas
const aluno1: Aluno = {
    id: 1,                // Identificador único do aluno
    nome: "Micael Santos", // Nome completo
    idade: 24,             // Idade
    matricula: "A001",     // Número de matrícula
    materia: "Matemática", // Matéria principal
    notas: []              // Inicializa sem notas, será preenchido posteriormente
};

const aluno2: Aluno = {
    id: 2,
    nome: "Ana Oliveira",
    idade: 22,
    matricula: "A002",
    materia: "Física",
    notas: []              // Inicializa sem notas
};

// Adiciona os alunos ao sistema usando o serviço de alunos
alunoService.adicionarAluno(aluno1);
alunoService.adicionarAluno(aluno2);

// --- Cadastro de disciplinas ---
// Criando objetos do tipo Disciplina com informações básicas
const matematica: Disciplina = { id: 1, nome: "Matemática", professor: "Carlos" };
const fisica: Disciplina = { id: 2, nome: "Física", professor: "Ricardo" };

// Adiciona as disciplinas ao sistema usando o serviço de disciplinas
disciplinaService.adicionarDisciplina(matematica);
disciplinaService.adicionarDisciplina(fisica);

// --- Registro de notas ---
// Registra notas para cada aluno em suas respectivas disciplinas
notaService.registrarNota(aluno1, matematica, 8.5);
notaService.registrarNota(aluno1, fisica, 9.0);

notaService.registrarNota(aluno2, matematica, 6.0);
notaService.registrarNota(aluno2, fisica, 5.5);

// --- Exibição dos boletins ---
// Itera sobre todos os alunos cadastrados para exibir seus boletins
alunoService.listarAlunos().forEach(aluno => {
    // Obtém todas as notas do aluno
    const notasAluno = notaService.listarNotasPorAluno(aluno);

    // Calcula a média das notas do aluno
    const media = notaService.calcularMediaAluno(aluno);

    // Verifica se o aluno está aprovado ou reprovado
    const aprovado = notaService.verificarAprovacao(aluno);

    // Exibe cabeçalho do boletim com o nome do aluno
    exibirCabecalho(aluno.nome);

    // Exibe informações básicas do aluno
    console.log(`Matrícula: ${aluno.matricula}`);
    console.log(`Idade: ${aluno.idade}`);
    linhaSeparadora();

    // Exibe todas as notas do aluno por disciplina
    notasAluno.forEach(n => {
        console.log(`Disciplina: ${n.disciplina.nome}`);
        console.log(`Professor: ${n.disciplina.professor}`);
        console.log(`Nota: ${formatarNota(n.valor)}`); // Formata a nota para exibição
        linhaSeparadora();
    });

    // Exibe média final e situação (aprovado/reprovado)
    console.log(`Média final: ${formatarNota(media)}`);
    console.log(`Situação: ${formatarStatus(aprovado)}\n`);

    // Salva o boletim do aluno em arquivo CSV
    salvarBoletimCSV(aluno, media, formatarStatus(aprovado));
});
