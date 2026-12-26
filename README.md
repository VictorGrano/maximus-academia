# Maximus Academia

Aplicativo mobile para academias, com áreas separadas para aluno e para treinador/administração: treinos, exercícios, usuários, personais, planos e mensalidades em um só lugar.


## O problema

Academias pequenas costumam controlar treinos, alunos e mensalidades em planilhas e conversas de WhatsApp. O aluno não tem acesso fácil ao próprio treino, e a gestão não enxerga quem está em dia ou atrasado sem conferir tudo manualmente.

## A solução

Um aplicativo React Native com duas experiências:

- **Aluno:** visualiza seus treinos e exercícios, detalhes de execução e o status da mensalidade.
- **Treinador/administração:** gerencia usuários, personais, planos e mensalidades, cria treinos e acompanha os alunos.

Os dados ficam no Firebase (Firestore e Storage), acessados diretamente pelo aplicativo.

## Funcionalidades

- Cadastro e login de usuários, com perfil e configurações
- Criação e visualização de treinos, com exercícios, detalhes e cronômetro de descanso
- Busca de alunos e tela de detalhes do usuário
- Gestão da academia: usuários, personais, planos e mensalidades
- Área do personal com seus alunos
- Upload de imagens (foto de perfil/exercícios) via Firebase Storage

## Stack

| Camada | Tecnologias |
| --- | --- |
| Mobile | React Native 0.74, Expo 51, React Navigation (stack + bottom tabs) |
| UI | React Native Paper, @expo/vector-icons |
| Backend como serviço | Firebase 10 (Firestore e Storage) |
| Outros | Axios, date-fns, AsyncStorage, expo-image-picker |

## Arquitetura

```mermaid
flowchart LR
    A[App mobile<br/>React Native / Expo] -->|SDK Firebase| B[(Firestore)]
    A --> C[Firebase Storage]
```

Hoje o app fala direto com o Firebase, sem um backend próprio no meio. Isso acelerou o desenvolvimento, mas concentra regras de negócio e controle de acesso no cliente e nas regras de segurança do Firestore.

## Como rodar

Pré-requisitos: Node.js 20+, um projeto Firebase próprio e o app Expo Go ou um emulador.

```bash
git clone https://github.com/VictorGrano/maximus-academia.git
cd maximus-academia/MaximusAcademia
npm install
npm start
```

Antes de rodar, crie seu projeto no [console do Firebase](https://console.firebase.google.com), ative Firestore e Storage e substitua os valores em `services/fireBaseConfig.js` pelos do seu projeto (valores de exemplo):

```js
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:exemplo",
};
```

Depois, leia o QR code do Expo com o app Expo Go.

## Estrutura do repositório

```text
maximus-academia/
└── MaximusAcademia/
    ├── screens/    # Telas: login, treinos, exercícios, gestão, mensalidades…
    ├── services/   # Configuração do Firebase
    └── assets/     # Imagens e ícones
```

## Status e limitações

- Aplicativo funcional nas áreas de aluno e de gestão, desenvolvido como projeto de portfólio/estudo aplicado.
- **Não há backend próprio**: o app acessa o Firebase diretamente. O próximo passo planejado é construir uma API em ASP.NET Core (autenticação JWT, papéis de aluno/treinador e regras no servidor) e migrar o app para consumi-la.
- Dependências de 2024 (Expo 51, React Native 0.74) ainda não atualizadas.
- Sem testes automatizados nem CI por enquanto.

## O que aprendi

- Desenhar fluxos diferentes para perfis diferentes (aluno × treinador/admin) no mesmo app.
- Modelar dados no Firestore pensando nas consultas que cada tela precisa fazer.
- Na prática, onde um BaaS ajuda (velocidade) e onde ele cobra o preço (regras e segurança no cliente) — motivação direta para o backend próprio que vem a seguir.
