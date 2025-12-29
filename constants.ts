import { Plan, Feature, Testimonial } from './types';

export const PLANS: Plan[] = [
  {
    name: 'Profissional',
    price: 'R$ 29',
    description: 'Ideal para quem está começando',
    features: [
      'Dashboard completo',
      'Agenda inteligente',
      'Gestão de clientes',
      'Chat interno',
      'Suporte por e-mail'
    ]
  },
  {
    name: 'Essencial',
    price: 'R$ 49',
    description: 'Para consultórios ativos',
    recommended: true,
    features: [
      'Tudo do Plano Profissional',
      'Histórico avançado',
      'Notificações',
      'Lembretes automáticos',
      'Gestão financeira básica'
    ]
  },
  {
    name: 'Premium',
    price: 'R$ 79',
    description: 'Para quem quer tudo no mesmo lugar',
    features: [
      'Tudo do Plano Essencial',
      'Vídeo chamada (em breve)',
      'Prontuários completos',
      'Envio de documentos',
      'Pagamentos online'
    ]
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Agenda Organizada',
    description: 'Gerencie sessões futuras, dias cheios e horários vagos sem planilhas.',
    icon: 'Calendar'
  },
  {
    title: 'Clientes na Palma da Mão',
    description: 'Histórico, dados e sessões de todos os seus pacientes em um só lugar.',
    icon: 'Users'
  },
  {
    title: 'Dashboard Inteligente',
    description: 'Visualize sessões do dia, total de clientes e atalhos rápidos.',
    icon: 'LayoutDashboard'
  },
  {
    title: 'Mensagens Centralizadas',
    description: 'Chat seguro para separar vida pessoal da profissional.',
    icon: 'MessageCircle'
  },
  {
    title: 'Prontuário Digital',
    description: 'Registre evoluções e anotações de forma segura e criptografada.',
    icon: 'FileText'
  },
  {
    title: 'Segurança Total',
    description: 'Dados em nuvem com backups automáticos e acesso restrito.',
    icon: 'ShieldCheck'
  }
];

export const TARGET_AUDIENCE = [
  'Terapeutas Holísticos',
  'Psicólogos',
  'Coaches',
  'Mentores',
  'Terapeutas Integrativos',
  'Consteladores',
  'Psicoterapeutas'
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dra. Ana Souza",
    role: "Psicóloga Clínica",
    text: "O TeraMind mudou minha vida! Antes eu perdia horas com planilhas e agendamentos manuais, agora tenho tudo organizado e sobra tempo para estudar e descansar.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana&backgroundColor=b6e3f4"
  },
  {
    name: "Marcos Oliveira",
    role: "Terapeuta Holístico",
    text: "Simplesmente fantástico. A interface é intuitiva e meus pacientes adoram receber os lembretes automáticos. Recomendo para qualquer profissional que queira evoluir.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcos&backgroundColor=c0aede"
  },
  {
    name: "Juliana Mendes",
    role: "Coach de Carreira",
    text: "A funcionalidade de prontuário é segura e fácil de usar. Sinto muito mais confiança em guardar os dados dos meus clientes aqui do que em papéis soltos.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana&backgroundColor=ffdfbf"
  }
];

export const SYSTEM_INSTRUCTION = `
Você é o assistente virtual inteligente da TeraMind. Seu objetivo é ajudar terapeutas interessados a entender como a plataforma pode organizar a vida deles.
Responda de forma curta, empática e profissional.
Use as seguintes informações como base:
- TeraMind organiza agenda, pacientes e financeiro.
- Planos: Profissional (29), Essencial (49), Premium (79).
- Diferenciais: Simplicidade, foco no cuidado humano, segurança.
- Recursos: Dashboard, Chat, Prontuário, Vídeo (em breve).
Se perguntarem sobre preços, explique o valor agregado. Se perguntarem sobre segurança, enfatize a criptografia.
`;