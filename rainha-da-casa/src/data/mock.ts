export type TaskStatus = "pendente" | "feita";
export type BillStatus = "pendente" | "paga" | "vencida";

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  color: string;
  avatarUrl?: string;
}

export interface ChoreTask {
  id: string;
  title: string;
  category: "Limpeza" | "Cozinha" | "Lavanderia" | "Organização" | "Compras" | "Pets";
  room: "Cozinha" | "Banheiros" | "Sala" | "Quartos" | "Lavanderia" | "Área externa";
  sequence: number;
  assignedTo: string;
  frequency: "Diária" | "Semanal" | "Mensal";
  status: TaskStatus;
  time?: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: "Hortifruti" | "Açougue" | "Padaria" | "Limpeza" | "Mercearia" | "Higiene";
  qty: string;
  price: number;
  checked: boolean;
}

export interface Bill {
  id: string;
  title: string;
  category: "Moradia" | "Utilidades" | "Educação" | "Saúde" | "Assinaturas" | "Outros";
  value: number;
  dueDate: string;
  status: BillStatus;
  icon: string;
}

export interface MealEntry {
  day: string;
  cafe: string;
  almoco: string;
  janta: string;
}

export const mockUser = {
  name: "Mariana Marques",
  avatarInitials: "MM",
  home: "Residência Bueno",
  streak: 12,
};

export const mockFamily: FamilyMember[] = [
  { id: "f1", name: "Mariana", role: "Mãe", color: "from-clay-400 to-clay-600" },
  { id: "f2", name: "Rafael", role: "Pai", color: "from-sage-400 to-sage-600" },
  { id: "f3", name: "Sofia", role: "Filha · 9 anos", color: "from-gold-400 to-gold-600" },
  { id: "f4", name: "Théo", role: "Filho · 6 anos", color: "from-ink-300 to-ink-500" },
];

export const mockTasks: ChoreTask[] = [
  { id: "t1", title: "Lavar a louça do café", category: "Cozinha", room: "Cozinha", sequence: 1, assignedTo: "f1", frequency: "Diária", status: "feita", time: "08:00" },
  { id: "t2", title: "Limpar o fogão e a pia", category: "Limpeza", room: "Cozinha", sequence: 2, assignedTo: "f2", frequency: "Diária", status: "pendente", time: "18:00" },
  { id: "t9", title: "Tirar o lixo da cozinha", category: "Limpeza", room: "Cozinha", sequence: 3, assignedTo: "f2", frequency: "Diária", status: "pendente" },
  { id: "t3", title: "Arrumar os quartos", category: "Organização", room: "Quartos", sequence: 1, assignedTo: "f3", frequency: "Diária", status: "pendente" },
  { id: "t10", title: "Abrir cortinas e arejar", category: "Organização", room: "Quartos", sequence: 2, assignedTo: "f4", frequency: "Diária", status: "pendente" },
  { id: "t4", title: "Passear com o Bidu", category: "Pets", room: "Área externa", sequence: 1, assignedTo: "f4", frequency: "Diária", status: "pendente", time: "17:00" },
  { id: "t11", title: "Varrer a área externa", category: "Limpeza", room: "Área externa", sequence: 2, assignedTo: "f2", frequency: "Diária", status: "pendente" },
  { id: "t12", title: "Dar descarga de limpeza nos vasos", category: "Limpeza", room: "Banheiros", sequence: 1, assignedTo: "f1", frequency: "Diária", status: "pendente" },
  { id: "t5", title: "Lavar roupas brancas", category: "Lavanderia", room: "Lavanderia", sequence: 1, assignedTo: "f1", frequency: "Semanal", status: "pendente" },
  { id: "t13", title: "Passar e dobrar as roupas", category: "Lavanderia", room: "Lavanderia", sequence: 2, assignedTo: "f1", frequency: "Semanal", status: "pendente" },
  { id: "t6", title: "Trocar lençóis", category: "Organização", room: "Quartos", sequence: 3, assignedTo: "f2", frequency: "Semanal", status: "pendente" },
  { id: "t7", title: "Limpar banheiros a fundo", category: "Limpeza", room: "Banheiros", sequence: 2, assignedTo: "f1", frequency: "Semanal", status: "feita" },
  { id: "t14", title: "Tirar o pó e passar pano na sala", category: "Limpeza", room: "Sala", sequence: 1, assignedTo: "f3", frequency: "Semanal", status: "pendente" },
  { id: "t8", title: "Organizar a despensa", category: "Organização", room: "Cozinha", sequence: 4, assignedTo: "f2", frequency: "Mensal", status: "pendente" },
];

export interface DiagnosticOption {
  id: string;
  label: string;
}
export interface DiagnosticQuestion {
  id: string;
  question: string;
  options: DiagnosticOption[];
}

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "q1",
    question: "Sua casa te dá paz ou peso?",
    options: [
      { id: "a", label: "Mais peso do que paz" },
      { id: "b", label: "Um cansaço constante" },
      { id: "c", label: "Tem dias bons e dias de sufoco" },
      { id: "d", label: "Tranquila, mas quero melhorar" },
    ],
  },
  {
    id: "q2",
    question: "O que mais pesa no seu dia a dia?",
    options: [
      { id: "a", label: "Tudo cai em mim" },
      { id: "b", label: "O cansaço no fim do dia" },
      { id: "c", label: "A bagunça volta rápido demais" },
      { id: "d", label: "A vergonha de receber visitas" },
    ],
  },
  {
    id: "q3",
    question: "Quem você cuida além da casa?",
    options: [
      { id: "a", label: "Filhos pequenos" },
      { id: "b", label: "Filhos maiores" },
      { id: "c", label: "Marido/companheiro" },
      { id: "d", label: "Só eu mesma" },
    ],
  },
  {
    id: "q4",
    question: "Quem segura a maior parte da casa?",
    options: [
      { id: "a", label: "Praticamente tudo cai em mim" },
      { id: "b", label: "Eu faço e às vezes peço ajuda" },
      { id: "c", label: "Há alguma ajuda, mas o peso é meu" },
      { id: "d", label: "A gente divide, mas falta organização" },
    ],
  },
  {
    id: "q5",
    question: "Qual frase mais combina com você?",
    options: [
      { id: "a", label: "Arrumo e em 2 dias tá bagunçado de novo" },
      { id: "b", label: "Eu sei o que fazer, mas nunca sobra tempo" },
      { id: "c", label: "Cada um faz do seu jeito e vira bagunça" },
      { id: "d", label: "Só preciso de um método pra seguir" },
    ],
  },
];

export interface RoutineDay {
  day: number;
  theme: "Limpeza" | "Organização" | "Lavanderia" | "Economia doméstica";
  task: string;
}

const routineThemes: RoutineDay["theme"][] = ["Limpeza", "Organização", "Lavanderia", "Economia doméstica"];
const routineTasksByTheme: Record<RoutineDay["theme"], string[]> = {
  Limpeza: ["Limpar os vidros das janelas", "Lavar as cortinas", "Higienizar o colchão", "Limpar atrás dos móveis"],
  Organização: ["Doar 10 peças de roupa que não usa", "Organizar a gaveta de utensílios", "Arrumar o armário de produtos de limpeza", "Organizar a dispensa por categoria"],
  Lavanderia: ["Limpar o filtro da máquina de lavar", "Revisar o cesto de roupa para doação", "Organizar o varal e os pregadores", "Separar roupas de cama por tamanho"],
  "Economia doméstica": ["Revisar assinaturas que não usa", "Planejar o cardápio da semana", "Comparar preços do supermercado", "Anotar os gastos fixos do mês"],
};

export const routinePlan: RoutineDay[] = Array.from({ length: 30 }, (_, i) => {
  const theme = routineThemes[i % routineThemes.length];
  const pool = routineTasksByTheme[theme];
  return { day: i + 1, theme, task: pool[Math.floor(i / routineThemes.length) % pool.length] };
});

export const mockShopping: ShoppingItem[] = [
  { id: "s1", name: "Tomate", category: "Hortifruti", qty: "1 kg", price: 8.9, checked: false },
  { id: "s2", name: "Alface crespa", category: "Hortifruti", qty: "2 un", price: 6.0, checked: false },
  { id: "s3", name: "Banana prata", category: "Hortifruti", qty: "1 dz", price: 7.5, checked: true },
  { id: "s4", name: "Peito de frango", category: "Açougue", qty: "1 kg", price: 18.9, checked: false },
  { id: "s5", name: "Pão francês", category: "Padaria", qty: "500 g", price: 9.5, checked: false },
  { id: "s6", name: "Detergente", category: "Limpeza", qty: "2 un", price: 5.4, checked: false },
  { id: "s7", name: "Sabão em pó", category: "Limpeza", qty: "1 un", price: 22.9, checked: true },
  { id: "s8", name: "Arroz branco", category: "Mercearia", qty: "5 kg", price: 28.0, checked: false },
  { id: "s9", name: "Café em pó", category: "Mercearia", qty: "500 g", price: 14.9, checked: false },
  { id: "s10", name: "Shampoo infantil", category: "Higiene", qty: "1 un", price: 16.5, checked: false },
];

export const mockBills: Bill[] = [
  { id: "b1", title: "Aluguel", category: "Moradia", value: 2100, dueDate: "05/01/2027", status: "paga", icon: "Home" },
  { id: "b2", title: "Condomínio", category: "Moradia", value: 480, dueDate: "10/01/2027", status: "pendente", icon: "Building2" },
  { id: "b3", title: "Energia elétrica", category: "Utilidades", value: 312.4, dueDate: "15/01/2027", status: "pendente", icon: "Zap" },
  { id: "b4", title: "Internet + TV", category: "Utilidades", value: 149.9, dueDate: "08/01/2027", status: "vencida", icon: "Wifi" },
  { id: "b5", title: "Escola — Sofia e Théo", category: "Educação", value: 1890, dueDate: "05/01/2027", status: "paga", icon: "GraduationCap" },
  { id: "b6", title: "Plano de saúde", category: "Saúde", value: 940, dueDate: "20/01/2027", status: "pendente", icon: "HeartPulse" },
  { id: "b7", title: "Streaming (3 apps)", category: "Assinaturas", value: 64.7, dueDate: "12/01/2027", status: "pendente", icon: "Clapperboard" },
];

export const mockMeals: MealEntry[] = [
  { day: "Segunda", cafe: "Pão na chapa + café", almoco: "Frango grelhado, arroz e salada", janta: "Sopa de legumes" },
  { day: "Terça", cafe: "Vitamina de banana", almoco: "Feijoada light", janta: "Omelete com salada" },
  { day: "Quarta", cafe: "Tapioca com queijo", almoco: "Macarrão ao sugo", janta: "Sanduíche natural" },
  { day: "Quinta", cafe: "Pão na chapa + café", almoco: "Carne moída com purê", janta: "Panqueca de legumes" },
  { day: "Sexta", cafe: "Iogurte com granola", almoco: "Peixe assado com legumes", janta: "Pizza caseira" },
  { day: "Sábado", cafe: "Café da manhã reforçado", almoco: "Churrasco em família", janta: "Sobras do almoço" },
  { day: "Domingo", cafe: "Pão de queijo", almoco: "Almoço em família", janta: "Sopa leve" },
];

export const quickActions = [
  { id: "tarefas", title: "Tarefas", icon: "ListChecks", to: "/tarefas", color: "from-clay-400 to-clay-600" },
  { id: "compras", title: "Compras", icon: "ShoppingBasket", to: "/compras", color: "from-sage-400 to-sage-600" },
  { id: "financeiro", title: "Finanças", icon: "Wallet", to: "/financeiro", color: "from-gold-500 to-gold-600" },
  { id: "cardapio", title: "Cardápio", icon: "UtensilsCrossed", to: "/cardapio", color: "from-clay-500 to-ink-700" },
  { id: "familia", title: "Família", icon: "Users", to: "/familia", color: "from-ink-400 to-ink-600" },
  { id: "perfil", title: "Mais", icon: "Sparkles", to: "/perfil", color: "from-sage-500 to-clay-600" },
];

export const faxinaRapidaTasks: string[] = [
  "Recolher objetos espalhados pela sala",
  "Limpar a pia e a bancada da cozinha",
  "Organizar uma gaveta bagunçada",
  "Tirar o pó da estante",
  "Dobrar uma peça de roupa esquecida",
  "Arrumar os sapatos na entrada",
  "Limpar a mesa de trabalho",
  "Esvaziar as lixeiras da casa",
  "Guardar louça da escorredora",
  "Passar um pano no espelho do banheiro",
];
