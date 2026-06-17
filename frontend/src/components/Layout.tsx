import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { getCurrentUser, loadProjects, roleLabels, setCurrentUser, users, type Project } from '../data'

type LayoutProps = {
  children: ReactNode
  breadcrumb?: string
  breadcrumbs?: { label: string }[]
  showStages?: boolean
  activeProject?: Project
  selectedStage?: number
  onStageChange?: (stage: number) => void
}

const stages = ['Briefing', 'Estudo Preliminar', 'Compatibilização', 'Projeto Executivo', 'Orçamentação', 'Gestão de Obra']

export function Layout({ children, breadcrumb = 'Projetos', breadcrumbs, showStages = false, activeProject, selectedStage: selectedStageProp, onStageChange }: LayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const [projects] = useState<Project[]>(() => loadProjects())
  const [userId, setUserId] = useState(getCurrentUser().id)
  const [internalSelectedStage, setInternalSelectedStage] = useState(() => activeProject?.release ? 2 : 1)
  const mainRef = useRef<HTMLElement>(null)

  const user = users.find((item) => item.id === userId) || users[0]

  const changeUser = (id: string) => {
    setUserId(id)
    setCurrentUser(id)
    window.dispatchEvent(new Event('mognar:user-change'))
  }

  const breadcrumbLabel = breadcrumbs?.map((item) => item.label).join(' / ') || breadcrumb
  const selectedStage = selectedStageProp || internalSelectedStage
  const selectStage = (stage: number) => {
    setInternalSelectedStage(stage)
    onStageChange?.(stage)
  }

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [location.pathname, selectedStage])

  return (
    <div className="h-screen overflow-hidden bg-white text-slate-950">
      <header className="fixed left-0 right-0 top-0 z-30 flex h-14 items-center border-b border-[#E5E7EB] bg-white">
        <button onClick={() => navigate('/projetos')} className="flex h-full w-[240px] items-center px-6 text-[20px] font-bold text-slate-950">
          Mognar
        </button>
        <div className="flex flex-1 items-center justify-center text-sm font-medium text-slate-600">{breadcrumbLabel}</div>
        <div className="flex w-[300px] items-center justify-end gap-3 px-6">
          <label className="flex items-center gap-2 text-xs text-slate-500">
            Logar como:
            <select value={userId} onChange={(event) => changeUser(event.target.value)} className="h-8 rounded-[6px] border border-[#E5E7EB] bg-white px-2 text-sm text-slate-900 outline-none focus:border-[#2563EB]">
              {users.map((item) => (
                <option key={item.id} value={item.id}>{item.name} — {roleLabels[item.role]}</option>
              ))}
            </select>
          </label>
          <span className="rounded-[4px] bg-blue-50 px-2 py-1 text-[11px] font-semibold text-[#2563EB]">{roleLabels[user.role]}</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-xs font-semibold text-white">
            {user.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
          </div>
        </div>
      </header>

      <aside className="fixed bottom-0 left-0 top-14 z-20 flex w-[240px] flex-col border-r border-[#E5E7EB] bg-[#F9FAFB]">
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Projetos</div>
          <div className="space-y-1">
            {projects.map((project) => {
              const active = location.pathname.includes(`/projetos/${project.id}`)
              return (
                <Link
                  key={project.id}
                  to={`/projetos/${project.id}/etapa/1`}
                  className={`block border-l-[3px] px-4 py-3 text-sm transition ${active ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]' : 'border-transparent text-slate-700 hover:bg-white'}`}
                >
                  <span className="block truncate font-medium">{project.name}</span>
                  <span className="block truncate text-xs text-slate-500">{project.clientName}</span>
                </Link>
              )
            })}
          </div>
        </div>
        <div className="border-t border-[#E5E7EB] p-4">
          <button onClick={() => navigate('/projetos/novo')} className="flex h-10 w-full items-center justify-center gap-2 rounded-[6px] bg-[#2563EB] px-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={16} /> Novo Projeto
          </button>
        </div>
      </aside>

      {showStages && activeProject && (
        <div className="fixed left-[240px] right-0 top-14 z-20 border-b border-[#E5E7EB] bg-white px-8 py-4">
          <div className="flex items-start">
            {stages.map((label, index) => {
              const step = index + 1
              const released = Boolean(activeProject.release && step === 1)
              const current = activeProject.release ? step === 2 : step === 1
              const locked = step > (activeProject.release ? 2 : 1)
              const selected = selectedStage === step
              const clickable = released || current
              return (
                <div key={label} className="relative flex flex-1 flex-col items-center">
                  {index < stages.length - 1 && (
                    <div className={`absolute left-1/2 top-4 h-0.5 w-full ${index === 0 && activeProject.release ? 'bg-[#16A34A]' : step === 1 ? 'bg-[#2563EB]' : 'bg-[#E5E7EB]'}`} />
                  )}
                  <button
                    type="button"
                    disabled={!clickable}
                    onClick={() => selectStage(step)}
                    className={`group relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${selected ? 'ring-4 ring-blue-100' : ''} ${clickable ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'} ${released ? 'bg-[#16A34A] text-white' : current ? 'bg-[#2563EB] text-white' : 'bg-slate-200 text-slate-500'}`}
                    title={clickable ? `Visualizar ${label}` : `${label} bloqueada`}
                  >
                    {released ? '✓' : locked ? '🔒' : step}
                  </button>
                  <button
                    type="button"
                    disabled={!clickable}
                    onClick={() => selectStage(step)}
                    className={`mt-2 max-w-[130px] text-center text-xs transition ${clickable ? 'cursor-pointer hover:text-[#2563EB]' : 'cursor-not-allowed'} ${selected ? 'font-bold text-[#2563EB]' : locked ? 'text-slate-400' : 'text-slate-600'}`}
                  >
                    {label}
                  </button>
                </div>
              )
            })}
          </div>
          <div className="mt-4 flex justify-center">
            <div className="rounded-[6px] border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#2563EB]">
              Visualizando: Etapa {selectedStage} — {stages[selectedStage - 1]}
              {selectedStage === 2 && activeProject.release ? ' · liberada para acesso' : ''}
            </div>
          </div>
        </div>
      )}

      <main ref={mainRef} className={`ml-[240px] overflow-y-auto bg-white px-8 pb-10 ${showStages ? 'mt-[230px] h-[calc(100vh-230px)] pt-8' : 'mt-14 h-[calc(100vh-56px)] pt-8'}`}>
        {children}
      </main>
    </div>
  )
}
