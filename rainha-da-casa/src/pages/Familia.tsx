import TopBar from "../components/TopBar";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { Avatar, Card } from "../components/ui";

export default function Familia() {
  const { family, tasks } = useApp();

  return (
    <div className="flex h-full flex-col">
      <TopBar title="Família" subtitle={`${family.length} pessoas em casa`} />
      <Screen>
        <div className="space-y-3">
          {family.map((member) => {
            const memberTasks = tasks.filter((t) => t.assignedTo === member.id);
            const done = memberTasks.filter((t) => t.status === "feita").length;
            return (
              <Card key={member.id} className="flex items-center gap-3">
                <Avatar initials={member.name[0]} gradient={member.color} size={52} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[var(--text-primary)]">{member.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{member.role}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-base font-bold text-[var(--text-primary)]">{done}/{memberTasks.length}</p>
                  <p className="text-[10px] text-[var(--text-secondary)]">tarefas</p>
                </div>
              </Card>
            );
          })}
        </div>
        <button className="mt-5 w-full rounded-2xl border-2 border-dashed border-[var(--border-soft)] py-3.5 text-sm font-semibold text-[var(--text-secondary)]">
          + Adicionar pessoa
        </button>
      </Screen>
    </div>
  );
}
