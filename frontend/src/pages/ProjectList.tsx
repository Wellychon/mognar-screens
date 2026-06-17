import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Layout } from '../components/Layout'
import { formatDate, loadProjects, type Project, type Status } from '../data'

const statusClass: Record<Status, string> = {
  'Em andamento': 'bg-blue-50 text-[#2563EB]',
  'Aguardando liberação': 'bg-yellow-50 text-[#CA8A04]',
  Liberada: 'bg-green-50 text-[#16A34A]',
}

export function ProjectList() {
  const navigate = useNavigate()
  const [projects] = useState<Project[]>(() => loadProjects())

  return (
    <Layout breadcrumb="Projetos">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Meus Projetos</h1>
          <button onClick={() => navigate('/projetos/novo')} className="flex h-10 items-center gap-2 rounded-[6px] bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={16} /> Novo Projeto
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-[8px] border border-dashed border-[#E5E7EB] p-10 text-center text-slate-500">
            Nenhum projeto ainda. Clique em Novo Projeto para começar.
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => navigate(`/projetos/${project.id}/etapa/1`)}
                className="rounded-[8px] border border-[#E5E7EB] bg-white p-5 text-left transition hover:border-[#2563EB] hover:shadow-sm"
              >
                <div className="mb-1 text-base font-bold text-slate-950">{project.name}</div>
                <div className="mb-4 text-sm text-slate-500">{project.clientName}</div>
                <div className="mb-4 text-sm text-slate-700">Início: {formatDate(project.startDate)}</div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-[4px] border border-[#E5E7EB] px-2 py-1 text-xs font-medium text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-[#2563EB]" /> Etapa {project.currentStage} — Briefing
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass[project.status]}`}>
                    {project.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
