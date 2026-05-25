import { Card, Pergunta } from "@/type";

export const cards: Card[] = [
  { nome: 'Meu Perfil', icone: 'person', rota: '/(telas)/MeuPerfil' },
  { nome: 'Cozinhar', icone: 'restaurant', rota: '/(telas)/Cozinhar' },
  { nome: 'Cuidados', icone: 'healing', rota: '/(telas)/Cuidados' },
  { nome: 'Equipe', icone: 'lightbulb', rota: '/(telas)/Equipe' },
  { nome: 'Sugestão', icone: 'help', rota: '/(telas)/Sugestao' },
];

export const perguntas: Pergunta[] = [
  {
    pergunta: 'Qual é o seu objetivo?',
    opcoes: ['Perder peso', 'Ganhar massa', 'Manter peso', 'Melhorar saúde', 'Controlar alimentação'],
  },
  {
    pergunta: 'Você possui alguma restrição alimentar?',
    opcoes: ['Não', 'Diabetes', 'Pressão alta', 'Gravidez', 'Intolerância à lactose', 'Outro'],
  },
  {
    pergunta: 'Com que frequência você pratica atividades físicas e qual o nível de intensidade?',
    opcoes: ['Não pratico', '1-2 vezes por semana, leve', '3-4 vezes por semana, moderado', '5+ vezes por semana, intenso'],
  },
  {
    pergunta: 'Como você descreveria seus hábitos alimentares atualmente?',
    opcoes: [
      'Comer de forma irregular, sem rotina',
      'Tento comer saudável, mas ainda consumo ultraprocessados',
      'Mantenho uma alimentação equilibrada na maior parte do tempo',
      'Seguo uma dieta bem estruturada, contando calorias/macros',
    ],
  },
];
