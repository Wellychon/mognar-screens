import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  FolderOpen, Clock, Bell, CheckSquare, FileText, ShoppingCart,
  ArrowRight, AlertTriangle
} from 'lucide-react'
import { Layout } from '../components/Layout'

const PERSONA_AVATAR: Record<string, string> = {
  gestor: '#ac440e', arq: '#2d5266', eng: '#4a6b3e', cli: '#b56d3a', admin: '#5a3a72',
}

function Avatar({ initials, role }: { initials: string; role: string }) {
  const bg = PERSONA_AVATAR[role] || '#6b7280'
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold -ml-1.5 first:ml-0 border-2 border-white"
      style={{ background: bg }}
      title={initials}
    >
      {initials}
    </div>
  )
}

type DotState = 'done' | 'current' | 'future'
function StageDots({ dots }: { dots: DotState[] }) {
  return (
    <div className="flex gap-[5px] items-center mt-0.5">
      {dots.map((d, i) => (
        <span
          key={i}
          className="w-[11px] h-[11px] rounded-full"
          style={{
            background: d === 'done' ? '#16A34A' : d === 'current' ? '#ac440e' : '#ddd5ce',
            boxShadow: d === 'current' ? '0 0 0 3px rgba(172,68,14,.2)' : undefined,
          }}
        />
      ))}
    </div>
  )
}

interface ProjectCardProps {
  borderColor: string
  badgeColor: 'yellow' | 'green' | 'terracotta' | 'neutral'
  badgeLabel: string
  code: string
  name: string
  location: string
  stageName: string
  dots: DotState[]
  doneCount: number
  team: { initials: string; role: string }[]
  pending?: { color: 'yellow' | 'red'; message: string }
  onClick: () => void
}

const BADGE_CLASSES: Record<string, string> = {
  yellow: 'bg-[#fef3c7] text-[#D97706] border border-[#fde68a]',
  green: 'bg-[#dcfce7] text-[#16A34A] border border-[#bbf7d0]',
  terracotta: 'bg-[#fef2ee] text-[#ac440e] border border-[#fbd5c5]',
  neutral: 'bg-[#f3f4f6] text-[#6b7280] border border-[#e5e7eb]',
}

function ProjectCard({
  borderColor, badgeColor, badgeLabel, code, name, location,
  stageName, dots, doneCount, team, pending, onClick,
}: ProjectCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-bone rounded-xl shadow-[0_1px_3px_rgba(0,0,0,.08)] px-7 py-[22px] grid gap-8 items-center cursor-pointer hover:shadow-[0_4px_16px_rgba(0,0,0,.10)] hover:-translate-y-px transition-all duration-150 group"
      style={{ borderLeft: `4px solid ${borderColor}`, gridTemplateColumns: '1.4fr 1fr 1fr auto' }}
    >
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
          <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-0.5 rounded-full ${BADGE_CLASSES[badgeColor]}`}>
            <span className="w-[6px] h-[6px] rounded-full" style={{ background: 'currentColor' }} />
            {badgeLabel}
          </span>
          <span className="font-mono text-[10px] bg-[#f3f4f6] text-[#6b7280] px-1.5 py-0.5 rounded uppercase tracking-widest">{code}</span>
        </div>
        <h3 className="font-serif text-[26px] text-navy-ink leading-[1.05] tracking-[-0.005em] font-normal">{name}</h3>
        <span className="font-mono text-[11px] tracking-[.06em] text-ink-500 uppercase">{location}</span>
      </div>

      {/* Stage */}
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-500">Etapa atual</span>
        <span className="text-[14px] text-navy-ink font-semibold">{stageName}</span>
        <div className="flex items-center gap-2">
          <StageDots dots={dots} />
          <span className="font-mono text-[11px] text-ink-700 ml-1.5">{doneCount}/6</span>
        </div>
      </div>

      {/* Team */}
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-500">Equipe</span>
        <div className="flex items-center gap-2.5">
          <div className="flex">
            {team.map((m, i) => <Avatar key={i} initials={m.initials} role={m.role} />)}
          </div>
          <span className="font-mono text-[11px] text-ink-500">{team.length} pessoas</span>
        </div>
      </div>

      {/* Arrow */}
      <div className="w-10 h-10 rounded-full bg-paper border border-bone flex items-center justify-center text-navy-ink group-hover:bg-terracotta group-hover:text-white group-hover:border-terracotta transition-all duration-150">
        <ArrowRight size={16} strokeWidth={1.8} />
      </div>

      {/* Pending row */}
      {pending && (
        <div
          className="col-span-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] mt-1"
          style={{
            background: pending.color === 'yellow' ? '#fef3c7' : '#fee2e2',
            color: pending.color === 'yellow' ? '#D97706' : '#DC2626',
          }}
        >
          <AlertTriangle size={16} strokeWidth={1.8} />
          <span dangerouslySetInnerHTML={{ __html: pending.message }} />
        </div>
      )}
    </div>
  )
}

interface ActionCardProps {
  accent: string
  accentSoft: string
  icon: React.ReactNode
  title: string
  description: string
  buttonLabel: string
  metaLabel: string
  metaValue: string
  onClick: () => void
}

function ActionCard({ accent, accentSoft, icon, title, description, buttonLabel, metaLabel, metaValue, onClick }: ActionCardProps) {
  return (
    <div className="bg-white border border-bone rounded-xl shadow-[0_1px_3px_rgba(0,0,0,.08)] p-6 flex flex-col gap-3 relative overflow-hidden">
      <div className="absolute left-0 top-0 right-0 h-[3px]" style={{ background: accent }} />
      <div className="w-10 h-10 rounded-[10px] flex items-center justify-center" style={{ background: accentSoft, color: accent }}>
        {icon}
      </div>
      <h4 className="font-serif text-[22px] text-navy-ink leading-[1.1] tracking-[-0.005em] font-normal">{title}</h4>
      <p className="text-[13px] text-ink-500 leading-relaxed m-0">{description}</p>
      <button
        onClick={onClick}
        className="self-start mt-1 h-9 px-3.5 rounded-lg text-[13px] font-medium text-white flex items-center gap-1.5 hover:brightness-90 transition-all"
        style={{ background: accent }}
      >
        {buttonLabel}
      </button>
      <div className="mt-auto pt-3 border-t border-bone flex justify-between font-mono text-[11px] text-ink-500 tracking-[.04em]">
        <span>{metaLabel}</span>
        <strong className="text-navy-ink font-semibold">{metaValue}</strong>
      </div>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

function formatDate() {
  return new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })
}

function getWeekNumber() {
  const d = new Date()
  const start = new Date(d.getFullYear(), 0, 1)
  return Math.ceil(((d.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7)
}

export function Dashboard() {
  const [user] = useState<{ name?: string; persona?: string } | null>(() => {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  })
  const navigate = useNavigate()

  if (!user) return <Navigate to="/login" replace />

  const firstName = user.name?.split(' ')[0] || user.persona
  const week = getWeekNumber()

  return (
    <Layout breadcrumbs={[{ label: 'Dashboard' }, { label: 'Visão geral' }]}>
      <div className="px-10 py-8 max-w-[1400px] mx-auto">

        {/* Page header */}
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="font-serif text-[44px] text-navy-ink leading-none tracking-tight">
              {getGreeting()}, <em className="italic">{firstName}.</em>
            </h1>
            <p className="text-[14px] text-ink-500 mt-2">Você tem 3 checklists pendentes e 1 aprovação aguardando hoje.</p>
          </div>
          <div className="text-right font-mono text-[12px] text-ink-500 tracking-[.04em] mt-1">
            <div className="text-navy-ink font-semibold text-[13px]">{formatDate()}</div>
            <div className="mt-0.5">Semana {week} · Sprint 4</div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {/* Projetos ativos */}
          <div className="bg-white border border-bone rounded-xl shadow-[0_1px_3px_rgba(0,0,0,.08)] p-6 relative overflow-hidden">
            <div className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-paper flex items-center justify-center text-ink-500">
              <FolderOpen size={18} strokeWidth={1.6} />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-500 mb-3">Projetos ativos</div>
            <div className="font-serif text-[48px] text-navy-ink leading-none">4</div>
            <div className="font-mono text-[11px] text-ink-500 mt-2">3 em obra · 1 em projeto</div>
          </div>

          {/* Checklists */}
          <div className="bg-white border border-bone rounded-xl shadow-[0_1px_3px_rgba(0,0,0,.08)] p-6 relative overflow-hidden">
            <div className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-[#fef3c7] flex items-center justify-center text-[#D97706]">
              <Clock size={18} strokeWidth={1.6} />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-500 mb-3">Checklists hoje</div>
            <div className="font-serif text-[48px] text-[#D97706] leading-none">3</div>
            <div className="font-mono text-[11px] text-ink-500 mt-2">2 do TARI · 1 do Ed. Boemia</div>
          </div>

          {/* Aprovações */}
          <div className="bg-white border border-bone rounded-xl shadow-[0_1px_3px_rgba(0,0,0,.08)] p-6 relative overflow-hidden">
            <div className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-[#fee2e2] flex items-center justify-center text-[#DC2626]">
              <Bell size={18} strokeWidth={1.6} />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-500 mb-3">Aprovações pendentes</div>
            <div className="font-serif text-[48px] text-[#DC2626] leading-none">1</div>
            <div className="font-mono text-[11px] text-ink-500 mt-2">Cliente TARI · 5d aguardando</div>
          </div>
        </div>

        {/* Projects */}
        <section className="mb-12">
          <div className="flex justify-between items-baseline mb-4">
            <h2 className="font-serif text-[28px] text-navy-ink font-normal">Meus projetos</h2>
            <div className="font-mono text-[11px] uppercase tracking-[.08em] text-ink-500">
              Ordenar: <span className="text-terracotta font-medium cursor-pointer">Atenção</span>
            </div>
          </div>
          <div className="flex flex-col gap-3.5">
            <ProjectCard
              borderColor="#D97706"
              badgeColor="yellow"
              badgeLabel="Atenção"
              code="TARI · 001"
              name="Restaurante TARI"
              location="R. Aspicuelta, 421 · Vila Madalena · SP"
              stageName="Gestão de Obra"
              dots={['done', 'done', 'done', 'done', 'done', 'current']}
              doneCount={5}
              team={[
                { initials: 'JL', role: 'gestor' },
                { initials: 'ML', role: 'arq' },
                { initials: 'JC', role: 'arq' },
                { initials: 'RN', role: 'eng' },
                { initials: 'RT', role: 'cli' },
              ]}
              pending={{ color: 'yellow', message: '<strong>Checklist de hoje não preenchido.</strong> Última atualização: ontem 18:32 por Rafael Nunes.' }}
              onClick={() => navigate('/projetos/1/etapas')}
            />
            <ProjectCard
              borderColor="#ac440e"
              badgeColor="terracotta"
              badgeLabel="Em andamento"
              code="BOEM · 014"
              name="Edifício Boemia · cobertura"
              location="Av. Higienópolis, 880 · Higienópolis · SP"
              stageName="Projeto Executivo"
              dots={['done', 'done', 'done', 'current', 'future', 'future']}
              doneCount={3}
              team={[
                { initials: 'JL', role: 'gestor' },
                { initials: 'ML', role: 'arq' },
                { initials: 'LB', role: 'cli' },
              ]}
              onClick={() => navigate('/projetos/1/etapas')}
            />
            <ProjectCard
              borderColor="#16A34A"
              badgeColor="green"
              badgeLabel="Em dia"
              code="CI · 022"
              name="Casa Itanhangá"
              location="Rua dos Três Irmãos, 90 · Vila Olímpia · SP"
              stageName="Compatibilização"
              dots={['done', 'done', 'current', 'future', 'future', 'future']}
              doneCount={2}
              team={[
                { initials: 'JL', role: 'gestor' },
                { initials: 'JC', role: 'arq' },
                { initials: 'RN', role: 'eng' },
                { initials: 'FC', role: 'cli' },
              ]}
              onClick={() => navigate('/projetos/1/etapas')}
            />
            <ProjectCard
              borderColor="#ddd5ce"
              badgeColor="neutral"
              badgeLabel="Briefing"
              code="LOSC · 031"
              name="Loja Oscar Freire"
              location="R. Oscar Freire, 502 · Jardins · SP"
              stageName="Briefing"
              dots={['current', 'future', 'future', 'future', 'future', 'future']}
              doneCount={0}
              team={[
                { initials: 'JL', role: 'gestor' },
                { initials: 'OF', role: 'cli' },
              ]}
              onClick={() => navigate('/projetos/1/etapas')}
            />
          </div>
        </section>

        {/* Quick actions */}
        <section>
          <h2 className="font-serif text-[28px] text-navy-ink font-normal mb-5">Ações rápidas</h2>
          <div className="grid grid-cols-3 gap-5">
            <ActionCard
              accent="#16A34A"
              accentSoft="#dcfce7"
              icon={<CheckSquare size={20} strokeWidth={1.6} />}
              title="Checklist do dia"
              description="Registre o progresso do canteiro de hoje — fotos, atividades, problemas."
              buttonLabel="Abrir checklist"
              metaLabel="Última atualização"
              metaValue="Ontem 18:32"
              onClick={() => navigate('/projetos/1/checklist')}
            />
            <ActionCard
              accent="#ac440e"
              accentSoft="#fef2ee"
              icon={<FileText size={20} strokeWidth={1.6} />}
              title="Relatório semanal"
              description="Compile o avanço da semana e envie ao cliente em um clique."
              buttonLabel="Novo relatório"
              metaLabel="Próxima entrega"
              metaValue="Sexta · 15 mai"
              onClick={() => navigate('/projetos/1/relatorio')}
            />
            <ActionCard
              accent="#D97706"
              accentSoft="#fef3c7"
              icon={<ShoppingCart size={20} strokeWidth={1.6} />}
              title="Compras pendentes"
              description="2 itens aguardando comprovante e 1 aguardando pagamento do cliente."
              buttonLabel="Ver compras"
              metaLabel="Total em aberto"
              metaValue="R$ 10.490,00"
              onClick={() => navigate('/projetos/1/compras')}
            />
          </div>
        </section>

      </div>
    </Layout>
  )
}
