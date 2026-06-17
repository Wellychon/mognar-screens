import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Layout } from '../components/Layout'
import { emptyProject, loadProjects, roleLabels, saveProjects, users, type Project } from '../data'

const ufs = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO']
const required = ['name', 'type', 'startDate', 'clientName', 'contactName', 'email', 'street', 'district', 'city', 'state', 'architect'] as const

export function ProjectCreate() {
  const navigate = useNavigate()
  const [project, setProject] = useState<Project>(emptyProject())
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const update = (field: keyof Project, value: string) => {
    setProject((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const submit = () => {
    const nextErrors: Record<string, string> = {}
    required.forEach((field) => {
      if (!String(project[field] || '').trim()) nextErrors[field] = 'Campo obrigatório'
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    const projects = loadProjects()
    const saved = { ...project, currentStage: 1 as const, status: 'Em andamento' as const }
    saveProjects([saved, ...projects])
    setTimeout(() => navigate(`/projetos/${saved.id}/etapa/1`), 500)
  }

  return (
    <Layout breadcrumb="Projetos / Novo Projeto">
      <div className="mx-auto max-w-[960px]">
        <button onClick={() => navigate('/projetos')} className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#2563EB]">
          <ArrowLeft size={16} /> Voltar
        </button>
        <h1 className="mb-8 text-3xl font-bold">Criar Novo Projeto</h1>

        <FormSection title="A. Dados do Projeto">
          <Field label="Nome do projeto" error={errors.name}><input className={input(errors.name)} value={project.name} onChange={(e) => update('name', e.target.value)} /></Field>
          <Field label="Tipo de obra" error={errors.type}><select className={input(errors.type)} value={project.type} onChange={(e) => update('type', e.target.value)}><option value="">Selecione</option><option>Reforma residencial</option><option>Reforma comercial</option><option>Obra nova residencial</option><option>Obra nova comercial</option></select></Field>
          <Field label="Data de início" error={errors.startDate}><input type="date" className={input(errors.startDate)} value={project.startDate} onChange={(e) => update('startDate', e.target.value)} /></Field>
          <Field label="Prazo estimado em dias úteis"><input type="number" className={input()} value={project.deadlineDays} onChange={(e) => update('deadlineDays', e.target.value)} /></Field>
        </FormSection>

        <FormSection title="B. Dados do Cliente">
          <Field label="Nome / Razão social" error={errors.clientName}><input className={input(errors.clientName)} value={project.clientName} onChange={(e) => update('clientName', e.target.value)} /></Field>
          <Field label="Nome de contato" error={errors.contactName}><input className={input(errors.contactName)} value={project.contactName} onChange={(e) => update('contactName', e.target.value)} /></Field>
          <Field label="E-mail" error={errors.email}><input type="email" className={input(errors.email)} value={project.email} onChange={(e) => update('email', e.target.value)} /></Field>
          <Field label="Telefone / WhatsApp"><input className={input()} placeholder="(00) 00000-0000" value={project.phone} onChange={(e) => update('phone', e.target.value)} /></Field>
          <Field label="CPF / CNPJ"><input className={input()} value={project.document} onChange={(e) => update('document', e.target.value)} /></Field>
        </FormSection>

        <FormSection title="C. Dados do Imóvel">
          <Field label="Endereço — rua + número" error={errors.street}><input className={input(errors.street)} value={project.street} onChange={(e) => update('street', e.target.value)} /></Field>
          <Field label="Bairro" error={errors.district}><input className={input(errors.district)} value={project.district} onChange={(e) => update('district', e.target.value)} /></Field>
          <Field label="Cidade" error={errors.city}><input className={input(errors.city)} value={project.city} onChange={(e) => update('city', e.target.value)} /></Field>
          <Field label="Estado" error={errors.state}><select className={input(errors.state)} value={project.state} onChange={(e) => update('state', e.target.value)}><option value="">UF</option>{ufs.map((uf) => <option key={uf}>{uf}</option>)}</select></Field>
          <Field label="CEP"><input className={input()} placeholder="00000-000" value={project.cep} onChange={(e) => update('cep', e.target.value)} /></Field>
          <Field label="Área total em m²"><input type="number" className={input()} value={project.area} onChange={(e) => update('area', e.target.value)} /></Field>
          <Field label="Descrição do imóvel" wide><textarea className={textarea()} value={project.propertyDescription} onChange={(e) => update('propertyDescription', e.target.value)} /></Field>
        </FormSection>

        <FormSection title="D. Equipe do Projeto">
          <Field label="Arquiteto responsável" error={errors.architect}><select className={input(errors.architect)} value={project.architect} onChange={(e) => update('architect', e.target.value)}><option value="">Selecione</option>{users.map((user) => <option key={user.id} value={user.name}>{user.name} — {roleLabels[user.role]}</option>)}</select></Field>
          <Field label="Engenheiro"><select className={input()} value={project.engineer} onChange={(e) => update('engineer', e.target.value)}><option value="">Selecione</option>{users.map((user) => <option key={user.id} value={user.name}>{user.name} — {roleLabels[user.role]}</option>)}</select></Field>
          <Field label="Gestor de obra"><select className={input()} value={project.manager} onChange={(e) => update('manager', e.target.value)}><option value="">Selecione</option>{users.map((user) => <option key={user.id} value={user.name}>{user.name} — {roleLabels[user.role]}</option>)}</select></Field>
          <Field label="Admin"><input readOnly className={`${input()} bg-slate-50`} value="Marcelo (automático)" /></Field>
        </FormSection>

        <button onClick={submit} disabled={loading} className="mb-10 flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#2563EB] px-5 text-sm font-semibold text-white disabled:opacity-70">
          {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          Criar projeto e ir para o Briefing →
        </button>
      </div>
    </Layout>
  )
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mb-6 rounded-[8px] border border-[#E5E7EB] p-5"><h2 className="mb-4 text-lg font-bold">{title}</h2><div className="grid grid-cols-2 gap-4">{children}</div></section>
}

function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return <label className={`block ${wide ? 'col-span-2' : ''}`}><span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>{children}{error && <span className="mt-1 block text-xs text-[#DC2626]">{error}</span>}</label>
}

function input(error?: string) {
  return `h-10 w-full rounded-[6px] border ${error ? 'border-[#DC2626]' : 'border-[#E5E7EB]'} px-3 text-sm outline-none focus:border-[#2563EB]`
}

function textarea() {
  return 'min-h-24 w-full rounded-[6px] border border-[#E5E7EB] px-3 py-2 text-sm outline-none focus:border-[#2563EB]'
}
