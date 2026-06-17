import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronDown, Upload } from 'lucide-react'
import { Layout } from '../components/Layout'
import { formatDate, formatDateTime, formatMoney, getCurrentUser, loadProjects, roleLabelByName, roleLabels, saveProjects, type Project, type Scope } from '../data'

const sectionNames = ['Resumo do Projeto', 'Escopo Contratado', 'Registro de Reunião de Briefing', 'Levantamento do Imóvel', 'Aceite do Cliente', 'Liberar Etapa 2']
const stageNames = ['Briefing', 'Estudo Preliminar', 'Compatibilização', 'Projeto Executivo', 'Orçamentação', 'Gestão de Obra']

export function ProjectDetails() {
  const { id = 'tari' } = useParams()
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>(() => loadProjects())
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true, 3: true, 4: true, 5: true })
  const [toast, setToast] = useState('')
  const [tag, setTag] = useState('')
  const [acceptanceOpen, setAcceptanceOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [acceptanceDate, setAcceptanceDate] = useState(today())
  const [releaseObservation, setReleaseObservation] = useState('')
  const [user, setUser] = useState(getCurrentUser())
  const [selectedStage, setSelectedStage] = useState(() => {
    const initialProjects = loadProjects()
    const initialProject = initialProjects.find((item) => item.id === id) || initialProjects[0]
    return initialProject?.release ? 2 : 1
  })

  useEffect(() => {
    const syncUser = () => setUser(getCurrentUser())
    window.addEventListener('mognar:user-change', syncUser)
    return () => window.removeEventListener('mognar:user-change', syncUser)
  }, [])

  const project = projects.find((item) => item.id === id) || projects[0]

  const updateProject = (next: Project, message?: string) => {
    const saved = projects.map((item) => (item.id === next.id ? next : item))
    setProjects(saved)
    saveProjects(saved)
    if (message) showToast(message)
  }

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3000)
  }

  const prerequisites = useMemo(() => {
    if (!project) return []
    return [
      ['Dados do projeto preenchidos', Boolean(project.name && project.type && project.startDate)],
      ['Dados do cliente preenchidos', Boolean(project.clientName && project.contactName && project.email)],
      ['Dados do imóvel preenchidos', Boolean(project.street && project.district && project.city && project.state)],
      ['Escopo contratado preenchido', Boolean(project.scope.saved && project.scope.description && project.scope.value)],
      ['Aceite do cliente registrado', Boolean(project.acceptance)],
      ['Registro de reunião de briefing (texto OU vídeo)', Boolean(project.meeting.savedAt && (project.meeting.transcript || project.meeting.videoName || project.meeting.transcriptFile))],
    ] as const
  }, [project])

  if (!project) {
    return <Layout><div>Projeto não encontrado.</div></Layout>
  }

  const allDone = prerequisites.every(([, done]) => done)
  const selectedStageName = stageNames[selectedStage - 1]
  const selectedStageUnlocked = selectedStage === 1 || Boolean(project.release && selectedStage === 2)

  const setScope = (scope: Scope) => updateProject({ ...project, scope })
  const setMeeting = (meeting: Project['meeting']) => updateProject({ ...project, meeting })
  const setSurvey = (survey: Project['survey']) => updateProject({ ...project, survey })

  const saveScope = () => {
    if (!project.scope.description || !project.scope.value) return showToast('Preencha descrição e valor do escopo')
    const status = project.acceptance ? project.status : 'Em andamento'
    updateProject({ ...project, status, scope: { ...project.scope, saved: true } }, 'Salvo com sucesso')
  }

  const saveMeeting = () => {
    if (project.meeting.videoName && !project.meeting.meetingDate) return showToast('Informe a data da reunião')
    updateProject({ ...project, meeting: { ...project.meeting, savedAt: new Date().toISOString() } }, 'Salvo com sucesso')
  }

  const confirmAcceptance = () => {
    const manualDate = acceptanceDate !== today()
    updateProject({
      ...project,
      status: 'Aguardando liberação',
      acceptance: {
        date: acceptanceDate,
        registeredAt: new Date().toISOString(),
        registeredBy: user.name,
        manualDate,
        scopeSnapshot: project.scope.description,
        valueSnapshot: project.scope.value,
      },
    }, 'Salvo com sucesso')
    setAcceptanceOpen(false)
  }

  const releaseStage = () => {
    if (!allDone) return
    updateProject({
      ...project,
      status: 'Liberada',
      currentStage: 2,
      release: { observation: releaseObservation, releasedAt: new Date().toISOString(), releasedBy: 'Marcelo' },
    }, 'Salvo com sucesso')
  }

  return (
    <Layout
      breadcrumb={`Projetos / ${project.name} / Etapa ${selectedStage}`}
      showStages
      activeProject={project}
      selectedStage={selectedStage}
      onStageChange={setSelectedStage}
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <h1 className="text-3xl font-bold">Etapa {selectedStage} — {selectedStageName}</h1>
              <StatusBadge status={selectedStage === 1 ? project.status : selectedStageUnlocked ? 'Em andamento' : 'Aguardando liberação'} />
            </div>
            <p className="text-sm text-slate-500">
              {selectedStage === 1
                ? `Data de início do projeto: ${formatDate(project.startDate)}`
                : `Etapa liberada em ${project.release ? formatDateTime(project.release.releasedAt) : '—'} por Marcelo`}
            </p>
          </div>
          <button onClick={() => navigate('/projetos')} className="rounded-[6px] border border-[#E5E7EB] px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Voltar para projetos</button>
        </div>

        {selectedStage === 2 && project.release && <StageTwoView project={project} onBack={() => setSelectedStage(1)} />}

        {selectedStage !== 1 && !selectedStageUnlocked && (
          <div className="rounded-[8px] border border-[#E5E7EB] bg-slate-50 p-6 text-sm text-slate-600">
            Esta etapa ainda está bloqueada. Libere as etapas anteriores para acessar.
          </div>
        )}

        {selectedStage === 1 && (
          <>

        <Accordion title={sectionNames[0]} open={open[0]} onToggle={() => setOpen({ ...open, 0: !open[0] })}>
          <div className="grid grid-cols-2 gap-4">
            <Info label="Projeto" value={project.name} />
            <Info label="Cliente" value={project.clientName} />
            <Info label="Contato" value={project.contactName} />
            <Info label="Endereço" value={`${project.street} — ${project.district}, ${project.city}/${project.state} — CEP ${project.cep || '—'}`} />
            <Info label="Tipo de obra" value={project.type} />
            <Info label="Início" value={formatDate(project.startDate)} />
            <Info label="Prazo" value={project.deadlineDays ? `${project.deadlineDays} dias úteis` : '—'} />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Equipe</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <PersonRole name={project.architect || '—'} role={roleLabelByName(project.architect) || 'Arquiteta'} />
                <PersonRole name={project.engineer || '—'} role={roleLabelByName(project.engineer) || 'Engenheiro'} />
                <PersonRole name={project.manager || '—'} role={roleLabelByName(project.manager) || 'Gestora'} />
                <PersonRole name="Marcelo" role="Admin" />
              </div>
            </div>
          </div>
          <button onClick={() => setEditOpen(true)} className="mt-5 rounded-[6px] border border-[#E5E7EB] px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Editar informações</button>
        </Accordion>

        <Accordion title={sectionNames[1]} open={open[1]} onToggle={() => setOpen({ ...open, 1: !open[1] })}>
          <Field label="Descrição do serviço"><textarea className={textarea()} value={project.scope.description} onChange={(e) => setScope({ ...project.scope, description: e.target.value, saved: false })} /></Field>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <Field label="Valor total contratado em R$"><input type="number" step="0.01" className={input()} value={project.scope.value} onChange={(e) => setScope({ ...project.scope, value: e.target.value, saved: false })} /></Field>
            <Field label="Forma de pagamento"><textarea className={textarea('min-h-20')} value={project.scope.payment} onChange={(e) => setScope({ ...project.scope, payment: e.target.value, saved: false })} /></Field>
          </div>
          <Field label="Observações contratuais"><textarea className={textarea('min-h-20')} value={project.scope.notes} onChange={(e) => setScope({ ...project.scope, notes: e.target.value, saved: false })} /></Field>
          <button onClick={saveScope} className="mt-4 rounded-[6px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white">Salvar escopo</button>
        </Accordion>

        <Accordion title={sectionNames[2]} open={open[2]} onToggle={() => setOpen({ ...open, 2: !open[2] })}>
          <h3 className="mb-3 font-semibold">3A — Vídeo da Reunião</h3>
          <UploadZone label="MP4, MOV, WebM, máx 500MB" onFile={(name) => setMeeting({ ...project.meeting, videoName: name })} fileName={project.meeting.videoName} />
          <div className="mt-4 grid grid-cols-3 gap-4">
            <Field label="Data da reunião"><input type="date" className={input()} value={project.meeting.meetingDate} onChange={(e) => setMeeting({ ...project.meeting, meetingDate: e.target.value })} /></Field>
            <Field label="Duração em minutos"><input type="number" className={input()} value={project.meeting.duration} onChange={(e) => setMeeting({ ...project.meeting, duration: e.target.value })} /></Field>
            <Field label="Participantes"><div className="flex gap-2"><input className={input()} value={tag} onChange={(e) => setTag(e.target.value)} /><button onClick={() => { if (tag.trim()) setMeeting({ ...project.meeting, participants: [...project.meeting.participants, tag.trim()] }); setTag('') }} className="rounded-[6px] border border-[#E5E7EB] px-3 text-sm">Add</button></div></Field>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">{project.meeting.participants.map((item) => <span key={item} className="rounded-full bg-blue-50 px-2 py-1 text-xs text-[#2563EB]">{item}</span>)}</div>
          <h3 className="mb-3 mt-5 font-semibold">3B — Transcrição</h3>
          <textarea className={textarea('min-h-[144px]')} value={project.meeting.transcript} onChange={(e) => setMeeting({ ...project.meeting, transcript: e.target.value })} />
          <div className="mt-3"><UploadZone label="TXT, DOCX ou PDF" onFile={(name) => setMeeting({ ...project.meeting, transcriptFile: name })} fileName={project.meeting.transcriptFile} /></div>
          <h3 className="mb-3 mt-5 font-semibold">3C — Notas adicionais</h3>
          <textarea className={textarea('min-h-24')} value={project.meeting.notes} onChange={(e) => setMeeting({ ...project.meeting, notes: e.target.value })} />
          <button onClick={saveMeeting} className="mt-4 rounded-[6px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white">Salvar registro de reunião</button>
          {project.meeting.savedAt && <div className="mt-4 rounded-[8px] border border-[#E5E7EB] p-4 text-sm text-slate-700">Registro salvo em {formatDateTime(project.meeting.savedAt)} · Data da reunião: {formatDate(project.meeting.meetingDate)}</div>}
        </Accordion>

        <Accordion title={sectionNames[3]} open={open[3]} onToggle={() => setOpen({ ...open, 3: !open[3] })}>
          {!project.survey.fileName && <div className="mb-4 rounded-[6px] bg-yellow-50 px-4 py-3 text-sm text-[#CA8A04]">⚠ Este documento ainda não foi recebido.</div>}
          <UploadZone label="PDF, DWG, imagem" onFile={(name) => setSurvey({ ...project.survey, fileName: name })} fileName={project.survey.fileName} />
          <div className="mt-4 grid grid-cols-2 gap-4">
            <Field label="Data do levantamento"><input type="date" className={input()} value={project.survey.date} onChange={(e) => setSurvey({ ...project.survey, date: e.target.value })} /></Field>
            <Field label="Observações"><textarea className={textarea('min-h-20')} value={project.survey.notes} onChange={(e) => setSurvey({ ...project.survey, notes: e.target.value })} /></Field>
          </div>
          <button onClick={() => updateProject({ ...project, survey: { ...project.survey, saved: true } }, 'Salvo com sucesso')} className="mt-4 rounded-[6px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white">Salvar levantamento</button>
        </Accordion>

        <Accordion title={sectionNames[4]} open={open[4]} onToggle={() => setOpen({ ...open, 4: !open[4] })}>
          <div className="mb-4 rounded-[6px] bg-blue-50 px-4 py-3 text-sm text-[#2563EB]">ℹ O aceite é registrado pela equipe em nome do cliente. O cliente não tem acesso ao sistema nesta fase.</div>
          {project.acceptance ? (
            <div className="space-y-3">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-[#16A34A]">
                ✅ Aceite registrado em {formatDate(project.acceptance.date)} às {new Date(project.acceptance.registeredAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} por {project.acceptance.registeredBy}
                <RolePill label={roleLabelByName(project.acceptance.registeredBy) || roleLabels[user.role]} />
              </div>
              <div className="rounded-[8px] border border-[#E5E7EB] p-4 text-sm"><strong>Escopo aprovado:</strong><p className="mt-1 text-slate-700">{project.acceptance.scopeSnapshot}</p><p className="mt-2 font-semibold">{formatMoney(project.acceptance.valueSnapshot)}</p></div>
              <p className="text-sm text-slate-700">Aguardando liberação da Etapa 2 pelo Admin.</p>
              {project.acceptance.manualDate && <p className="text-sm text-slate-500">Data editada manualmente para refletir data real do aceite.</p>}
            </div>
          ) : (
            <button disabled={!project.scope.saved || !project.scope.description || !project.scope.value} onClick={() => setAcceptanceOpen(true)} className="rounded-[6px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-300">Registrar aceite do cliente</button>
          )}
        </Accordion>

        {user.role === 'admin' && (
          <Accordion title={sectionNames[5]} open={open[5]} onToggle={() => setOpen({ ...open, 5: !open[5] })}>
            {project.release ? (
              <div className="flex items-center gap-2 rounded-[8px] border border-green-100 bg-green-50 p-4 text-sm font-semibold text-[#16A34A]">
                ✅ Etapa 2 liberada em {formatDateTime(project.release.releasedAt)} por Marcelo
                <RolePill label="Admin" />
              </div>
            ) : (
              <>
                <div className="mb-4 space-y-2">{prerequisites.map(([label, done]) => <div key={label} className="text-sm text-slate-700">{done ? '✅' : '☐'} {label}</div>)}</div>
                <Field label="Observação da liberação"><textarea className={textarea('min-h-20')} value={releaseObservation} onChange={(e) => setReleaseObservation(e.target.value)} /></Field>
                <button disabled={!allDone} onClick={releaseStage} className="mt-4 rounded-[6px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-300">Liberar Etapa 2</button>
              </>
            )}
          </Accordion>
        )}
          </>
        )}
      </div>

      {acceptanceOpen && (
        <Modal title="Registrar aceite do cliente" onClose={() => setAcceptanceOpen(false)}>
          <div className="space-y-3 text-sm text-slate-700">
            <Info label="Cliente" value={project.clientName} />
            <Info label="Escopo aprovado" value={project.scope.description} />
            <Info label="Valor contratado" value={formatMoney(project.scope.value)} />
            <Field label="Data do aceite"><input type="date" className={input()} value={acceptanceDate} onChange={(e) => setAcceptanceDate(e.target.value)} /></Field>
            <p>Confirmar que {project.clientName} aprovou este escopo?</p>
          </div>
          <ModalActions onCancel={() => setAcceptanceOpen(false)} onConfirm={confirmAcceptance} confirm="Confirmar aceite" />
        </Modal>
      )}

      {editOpen && (
        <EditProjectModal project={project} onClose={() => setEditOpen(false)} onSave={(next) => { updateProject(next, 'Salvo com sucesso'); setEditOpen(false) }} />
      )}

      {toast && <div className="fixed bottom-6 right-6 z-50 rounded-[8px] bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-lg">{toast}</div>}
    </Layout>
  )
}

function StageTwoView({ project, onBack }: { project: Project; onBack: () => void }) {
  return (
    <div className="space-y-4">
      <section className="rounded-[8px] border border-green-100 bg-green-50 p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#16A34A]">
          ✅ Etapa 2 liberada em {project.release ? formatDateTime(project.release.releasedAt) : '—'} por Marcelo
          <RolePill label="Admin" />
        </div>
        {project.release?.observation && <p className="mt-2 text-sm text-green-800">{project.release.observation}</p>}
      </section>

      <section className="rounded-[8px] border border-[#E5E7EB] bg-white p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Estudo Preliminar</h2>
            <p className="mt-1 text-sm text-slate-500">Área inicial da etapa liberada. Os documentos, layouts e aprovações desta etapa entram aqui.</p>
          </div>
          <StatusBadge status="Em andamento" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <StageTwoCard title="Briefing aprovado" value={project.acceptance ? 'Concluído' : 'Pendente'} tone={project.acceptance ? 'green' : 'yellow'} />
          <StageTwoCard title="Escopo base" value={formatMoney(project.scope.value)} tone="blue" />
          <StageTwoCard title="Responsável" value={`${project.architect || '—'} · ${roleLabelByName(project.architect) || 'Arquiteta'}`} tone="blue" />
        </div>

        <div className="mt-5 rounded-[8px] border border-dashed border-[#E5E7EB] p-5">
          <h3 className="font-semibold">Entregáveis da Etapa 2</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-700">
            <div>☐ Layout 1 — estudo de implantação</div>
            <div>☐ Layout 2 — alternativa de fluxo</div>
            <div>☐ Moodboard de referências</div>
            <div>☐ Aprovação interna do estudo preliminar</div>
          </div>
        </div>

        <button onClick={onBack} className="mt-5 rounded-[6px] border border-[#E5E7EB] px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Ver Briefing
        </button>
      </section>
    </div>
  )
}

function StageTwoCard({ title, value, tone }: { title: string; value: string; tone: 'blue' | 'green' | 'yellow' }) {
  const toneClass = {
    blue: 'bg-blue-50 text-[#2563EB]',
    green: 'bg-green-50 text-[#16A34A]',
    yellow: 'bg-yellow-50 text-[#CA8A04]',
  }[tone]

  return (
    <div className="rounded-[8px] border border-[#E5E7EB] p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</div>
      <div className={`mt-3 inline-flex rounded-[4px] px-2 py-1 text-sm font-semibold ${toneClass}`}>{value}</div>
    </div>
  )
}

function Accordion({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <section className="mb-4 rounded-[8px] border border-[#E5E7EB] bg-white">
      <button onClick={onToggle} className="flex w-full items-center justify-between px-5 py-4 text-left font-bold">
        {title}<ChevronDown size={18} className={`transition duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-200 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden"><div className="border-t border-[#E5E7EB] p-5">{children}</div></div>
      </div>
    </section>
  )
}

function UploadZone({ label, fileName, onFile }: { label: string; fileName: string; onFile: (name: string) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-[8px] border-2 border-dashed border-[#E5E7EB] p-5 text-sm text-slate-600 hover:border-[#2563EB] hover:bg-blue-50">
      <Upload size={18} className="text-[#2563EB]" />
      <span>{fileName || `Arraste arquivos ou clique para fazer upload (${label})`}</span>
      <input type="file" className="hidden" onChange={(e) => onFile(e.target.files?.[0]?.name || '')} />
    </label>
  )
}

function EditProjectModal({ project, onClose, onSave }: { project: Project; onClose: () => void; onSave: (project: Project) => void }) {
  const [draft, setDraft] = useState(project)
  const update = (field: keyof Project, value: string) => setDraft((current) => ({ ...current, [field]: value }))
  return (
    <Modal title="Editar informações" onClose={onClose}>
      <div className="grid grid-cols-2 gap-4">
        {(['name', 'type', 'startDate', 'deadlineDays', 'clientName', 'contactName', 'email', 'phone', 'document', 'street', 'district', 'city', 'state', 'cep', 'area', 'architect', 'engineer', 'manager'] as (keyof Project)[]).map((field) => (
          <Field key={field} label={labels[field] || field}><input type={field === 'startDate' ? 'date' : 'text'} className={input()} value={String(draft[field] || '')} onChange={(e) => update(field, e.target.value)} /></Field>
        ))}
        <Field label="Descrição do imóvel"><textarea className={textarea()} value={draft.propertyDescription} onChange={(e) => update('propertyDescription', e.target.value)} /></Field>
        <Field label="Admin"><input readOnly className={`${input()} bg-slate-50`} value="Marcelo (automático)" /></Field>
      </div>
      <ModalActions onCancel={onClose} onConfirm={() => onSave(draft)} confirm="Salvar alterações" />
    </Modal>
  )
}

const labels: Record<string, string> = {
  name: 'Nome do projeto', type: 'Tipo de obra', startDate: 'Data de início', deadlineDays: 'Prazo estimado em dias úteis', clientName: 'Nome / Razão social', contactName: 'Nome de contato', email: 'E-mail', phone: 'Telefone / WhatsApp', document: 'CPF / CNPJ', street: 'Endereço — rua + número', district: 'Bairro', city: 'Cidade', state: 'Estado', cep: 'CEP', area: 'Área total em m²', architect: 'Arquiteto responsável', engineer: 'Engenheiro', manager: 'Gestor de obra',
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-6"><div className="max-h-[88vh] w-full max-w-[780px] overflow-y-auto rounded-[8px] bg-white p-6 shadow-xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-bold">{title}</h2><button onClick={onClose} className="text-2xl leading-none text-slate-400 hover:text-slate-700">×</button></div>{children}</div></div>
}

function ModalActions({ onCancel, onConfirm, confirm }: { onCancel: () => void; onConfirm: () => void; confirm: string }) {
  return <div className="mt-6 flex justify-end gap-2"><button onClick={onCancel} className="rounded-[6px] border border-[#E5E7EB] px-4 py-2 text-sm font-semibold">Cancelar</button><button onClick={onConfirm} className="rounded-[6px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white">{confirm}</button></div>
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div><div className="mt-1 text-sm text-slate-950">{value || '—'}</div></div>
}

function PersonRole({ name, role }: { name: string; role: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[6px] border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-slate-900">
      {name}
      <RolePill label={role} />
    </span>
  )
}

function RolePill({ label }: { label: string }) {
  return <span className="rounded-[4px] bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">{label}</span>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>{children}</label>
}

function StatusBadge({ status }: { status: Project['status'] }) {
  const cls = status === 'Liberada' ? 'bg-green-50 text-[#16A34A]' : status === 'Aguardando liberação' ? 'bg-yellow-50 text-[#CA8A04]' : 'bg-blue-50 text-[#2563EB]'
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>{status}</span>
}

function input() {
  return 'h-10 w-full rounded-[6px] border border-[#E5E7EB] px-3 text-sm outline-none focus:border-[#2563EB]'
}

function textarea(extra = 'min-h-28') {
  return `${extra} w-full rounded-[6px] border border-[#E5E7EB] px-3 py-2 text-sm outline-none focus:border-[#2563EB]`
}

function today() {
  return new Date().toISOString().slice(0, 10)
}
