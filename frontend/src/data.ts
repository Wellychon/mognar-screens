export type Role = 'admin' | 'arquiteta' | 'gestora' | 'engenheiro'
export type Status = 'Em andamento' | 'Aguardando liberação' | 'Liberada'

export type User = {
  id: string
  name: string
  role: Role
}

export type Project = {
  id: string
  name: string
  type: string
  startDate: string
  deadlineDays: string
  clientName: string
  contactName: string
  email: string
  phone: string
  document: string
  street: string
  district: string
  city: string
  state: string
  cep: string
  area: string
  propertyDescription: string
  architect: string
  engineer: string
  manager: string
  admin: string
  currentStage: number
  status: Status
  scope: Scope
  meeting: Meeting
  survey: Survey
  acceptance?: Acceptance
  release?: Release
}

export type Scope = {
  description: string
  value: string
  payment: string
  notes: string
  saved: boolean
}

export type Meeting = {
  videoName: string
  meetingDate: string
  participants: string[]
  duration: string
  transcript: string
  transcriptFile: string
  notes: string
  savedAt: string
}

export type Survey = {
  fileName: string
  date: string
  notes: string
  saved: boolean
}

export type Acceptance = {
  date: string
  registeredAt: string
  registeredBy: string
  manualDate: boolean
  scopeSnapshot: string
  valueSnapshot: string
}

export type Release = {
  observation: string
  releasedAt: string
  releasedBy: string
}

export const users: User[] = [
  { id: 'marcelo', name: 'Marcelo', role: 'admin' },
  { id: 'maria-laura', name: 'Maria Laura', role: 'arquiteta' },
  { id: 'joyce', name: 'Joyce', role: 'gestora' },
  { id: 'rafael', name: 'Rafael', role: 'engenheiro' },
]

export const roleLabels: Record<Role, string> = {
  admin: 'Admin',
  arquiteta: 'Arquiteta',
  gestora: 'Gestora',
  engenheiro: 'Engenheiro',
}

export function roleByName(name: string) {
  return users.find((user) => user.name === name)?.role
}

export function roleLabelByName(name: string) {
  const role = roleByName(name)
  return role ? roleLabels[role] : ''
}

const tari: Project = {
  id: 'tari',
  name: 'TARI — Restaurante',
  type: 'Reforma comercial',
  startDate: '2026-02-23',
  deadlineDays: '40',
  clientName: 'NFR Gastronomia Ltda',
  contactName: 'Nuno Rebelo',
  email: 'nuno@nfrgastronomia.com.br',
  phone: '',
  document: '',
  street: 'Rua Girassol, nº 310',
  district: 'Vila Madalena',
  city: 'São Paulo',
  state: 'SP',
  cep: '05433-000',
  area: '',
  propertyDescription: '',
  architect: 'Maria Laura',
  engineer: 'Rafael',
  manager: 'Joyce',
  admin: 'Marcelo',
  currentStage: 1,
  status: 'Em andamento',
  scope: {
    description: 'Projeto Arquitetônico completo — levantamento, estudo preliminar (até 3 layouts), anteprojeto, projeto executivo, plantas e 3D',
    value: '15860.00',
    payment: '',
    notes: '',
    saved: true,
  },
  meeting: {
    videoName: '',
    meetingDate: '',
    participants: [],
    duration: '',
    transcript: '',
    transcriptFile: '',
    notes: '',
    savedAt: '',
  },
  survey: {
    fileName: '',
    date: '',
    notes: '',
    saved: false,
  },
}

export const emptyProject = (): Project => ({
  id: crypto.randomUUID(),
  name: '',
  type: '',
  startDate: '',
  deadlineDays: '',
  clientName: '',
  contactName: '',
  email: '',
  phone: '',
  document: '',
  street: '',
  district: '',
  city: '',
  state: '',
  cep: '',
  area: '',
  propertyDescription: '',
  architect: '',
  engineer: '',
  manager: '',
  admin: 'Marcelo',
  currentStage: 1,
  status: 'Em andamento',
  scope: { description: '', value: '', payment: '', notes: '', saved: false },
  meeting: { videoName: '', meetingDate: '', participants: [], duration: '', transcript: '', transcriptFile: '', notes: '', savedAt: '' },
  survey: { fileName: '', date: '', notes: '', saved: false },
})

export function loadProjects(): Project[] {
  const saved = localStorage.getItem('mognar-projects')
  if (!saved) {
    localStorage.setItem('mognar-projects', JSON.stringify([tari]))
    return [tari]
  }
  return JSON.parse(saved)
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem('mognar-projects', JSON.stringify(projects))
}

export function getCurrentUser(): User {
  const id = localStorage.getItem('mognar-user') || 'marcelo'
  return users.find((user) => user.id === id) || users[0]
}

export function setCurrentUser(id: string) {
  localStorage.setItem('mognar-user', id)
}

export const formatDate = (date: string) => {
  if (!date) return '—'
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}

export const formatDateTime = (date: string) => {
  if (!date) return '—'
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date))
}

export const formatMoney = (value: string) => {
  const number = Number(value || 0)
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(number)
}
