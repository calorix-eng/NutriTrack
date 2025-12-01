
import { Recipe, Challenge, CommunityPost } from './types';
import { generateId } from './utils/helpers';

export const DEFAULT_RECIPES: Recipe[] = [
  {
    id: 'rec1',
    name: 'Mingau de Aveia com Frutas',
    instructions: [
      'Misture a aveia e a água/leite em uma panela.',
      'Leve para ferver e cozinhe por 5 minutos.',
      'Cubra com frutas frescas e um fio de mel.'
    ],
    totalMacros: { calories: 350, protein: 10, carbs: 65, fat: 5 },
    ingredients: [
      { name: 'Aveia em Flocos', amount: '1/2 xícara', item: { name: 'Aveia', calories: 150, protein: 5, carbs: 27, fat: 3 } },
      { name: 'Frutas Vermelhas', amount: '1 xícara', item: { name: 'Frutas Vermelhas', calories: 85, protein: 1, carbs: 21, fat: 0.5 } },
      { name: 'Leite de Amêndoa', amount: '1 xícara', item: { name: 'Leite de Amêndoa', calories: 60, protein: 1, carbs: 8, fat: 2.5 } },
      { name: 'Mel', amount: '1 colher de sopa', item: { name: 'Mel', calories: 64, protein: 0, carbs: 17, fat: 0 } }
    ]
  },
   {
    id: 'rec2',
    name: 'Salada de Frango Grelhado',
    instructions: [
      'Grelhe o peito de frango até estar cozido.',
      'Pique as folhas verdes, tomate cereja e pepino.',
      'Fatie o frango e coloque sobre a salada.',
      'Tempere com azeite e limão.'
    ],
    totalMacros: { calories: 450, protein: 40, carbs: 15, fat: 25 },
    ingredients: [
      { name: 'Peito de Frango', amount: '150g', item: { name: 'Peito de Frango', calories: 248, protein: 45, carbs: 0, fat: 5 } },
      { name: 'Folhas Verdes', amount: '2 xícaras', item: { name: 'Mix de Folhas', calories: 20, protein: 2, carbs: 4, fat: 0 } },
      { name: 'Tomate Cereja', amount: '1/2 xícara', item: { name: 'Tomate Cereja', calories: 15, protein: 1, carbs: 3, fat: 0 } },
      { name: 'Azeite de Oliva', amount: '1 colher de sopa', item: { name: 'Azeite', calories: 119, protein: 0, carbs: 0, fat: 14 } },
      { name: 'Suco de Limão', amount: '1 colher de sopa', item: { name: 'Limão', calories: 3, protein: 0, carbs: 1, fat: 0 } }
    ]
  }
];

export const DEFAULT_CHALLENGES: Challenge[] = [
  { id: 'ch1', name: 'Herói da Hidratação', description: 'Beba 2,5 litros de água todos os dias por uma semana.', durationDays: 7 },
  { id: 'ch2', name: 'Força da Proteína', description: 'Bata sua meta de proteína todos os dias por 5 dias.', durationDays: 5 },
  { id: 'ch3', name: 'Movimento Consciente', description: 'Registre pelo menos 30 minutos de atividade por 7 dias seguidos.', durationDays: 7 }
];

export const DEFAULT_POSTS: CommunityPost[] = [
    {
        id: 'post1',
        authorId: 'system',
        authorName: 'Alex',
        text: 'Acabei de testar a receita de Salada de Frango do app! Deliciosa e fácil. #DiretoDaCozinha',
        category: 'From the Kitchen',
        likes: [],
        comments: [
            { id: generateId(), authorId: 'system2', authorName: 'Maria', text: 'Parece incrível!', timestamp: Date.now() }
        ],
        timestamp: Date.now() - 86400000,
        savedBy: []
    },
    {
        id: 'post2',
        authorId: 'system2',
        authorName: 'Maria',
        text: 'Me sentindo com muita energia após uma semana batendo as metas de hidratação. Continuem firmes, pessoal! 💪 #Motivação',
        category: 'Motivation',
        likes: [],
        comments: [],
        timestamp: Date.now() - 172800000,
        savedBy: []
    }
];
