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
  { id: "t1", title: "Lavar a louça do café", category: "Cozinha", assignedTo: "f1", frequency: "Diária", status: "feita", time: "08:00" },
  { id: "t2", title: "Passar pano na cozinha", category: "Limpeza", assignedTo: "f2", frequency: "Diária", status: "pendente", time: "18:00" },
  { id: "t3", title: "Arrumar os quartos", category: "Organização", assignedTo: "f3", frequency: "Diária", status: "pendente" },
  { id: "t4", title: "Passear com o Bidu", category: "Pets", assignedTo: "f4", frequency: "Diária", status: "pendente", time: "17:00" },
  { id: "t5", title: "Lavar roupas brancas", category: "Lavanderia", assignedTo: "f1", frequency: "Semanal", status: "pendente" },
  { id: "t6", title: "Trocar lençóis", category: "Organização", assignedTo: "f2", frequency: "Semanal", status: "pendente" },
  { id: "t7", title: "Limpar banheiros", category: "Limpeza", assignedTo: "f1", frequency: "Semanal", status: "feita" },
  { id: "t8", title: "Organizar a despensa", category: "Organização", assignedTo: "f2", frequency: "Mensal", status: "pendente" },
];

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
