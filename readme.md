//MICAEL DOMINGOS DOS SANTOS RA: 2511376
# Boletim-TS

Projeto em **TypeScript** para gerenciamento de alunos, disciplinas e boletins.  
O projeto está estruturado para compilação em JavaScript e execução com Node.js.

---

## 🗂 Estrutura do projeto

Boletim-TS/
│ package.json
│ tsconfig.json
├─ src/
│ ├─ index.ts
│ ├─ models/
│ │ └─ Aluno.ts
│ └─ services/
│ ├─ AlunoService.ts
│ └─ DisciplinaService.ts
└─ build/ # Pasta gerada após compilação


---

## ⚙️ Pré-requisitos

- Node.js >= 18
- npm
- TypeScript (`npx tsc` disponível via npm)

---

## 💻 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repo>
cd Boletim-TS

Instale as dependências:

npm install

Compilação

Compile os arquivos TypeScript para JavaScript na pasta build:

npx tsc

Execução

Após a compilação, rode o projeto:

node build/index.js
Você verá no console os alunos adicionados e qualquer funcionalidade implementada no index.ts.

Serviços

AlunoService: Adiciona, lista e busca alunos por matrícula.

DisciplinaService: (em desenvolvimento) Para gerenciar disciplinas.

⚡ Notas

O projeto está configurado para CommonJS, evitando problemas de ESM com Node.

skipLibCheck está ativado no tsconfig.json para ignorar erros de tipos externos.

🛠 Próximos passos

Implementar DisciplinaService e TurmaService.

Criar funcionalidades de boletim completo.

Adicionar testes unitários com Jest.