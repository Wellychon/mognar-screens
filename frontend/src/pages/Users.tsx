import { useState } from 'react'
import { Layout } from '../components/Layout'
import { Plus, Search, Users as UsersIcon, Clock, FolderOpen, Activity } from 'lucide-react'

const PERSONA_COLOR: Record<string, string> = {
  Admin: '#5a3a72', Gestor: '#ac440e', Arquiteto: '#2d5266', Engenheiro: '#4a6b3e', Cliente: '#b56d3a',
}

const USERS = [
  { id: 1, name: 'Marcelo Souza',  initials: 'MS', email: 'marcelo@mognar.com',      persona: 'Admin',      projects: 'Todos os projetos', status: 'active',  last: 'há 12 min' },
  { id: 2, name: 'Joyce Lima',     initials: 'JL', email: 'joyce@mognar.com',         persona: 'Gestor',     projects: 'TARI, Iguatemi, +2', status: 'active', last: 'há 4 min' },
  { id: 3, name: 'Fernanda Pires', initials: 'FP', email: 'fernanda@mognar.com',      persona: 'Gestor',     projects: 'Atelier 21',         status: 'active', last: 'ontem' },
  { id: 4, name: 'Maria Laura',    initials: 'ML', email: 'ml@estudio.com',           persona: 'Arquiteto',  projects: 'TARI',               status: 'active', last: 'há 2h' },
  { id: 5, name: 'Jeffer Costa',   initials: 'JC', email: 'jeffer@estudio.com',       persona: 'Arquiteto',  projects: 'TARI',               status: 'active', last: 'há 6h' },
  { id: 6, name: 'Rafael Nunes',   initials: 'RN', email: 'rafael@nb-engenharia.com', persona: 'Engenheiro', projects: 'TARI, Iguatemi',      status: 'active', last: 'há 1h' },
  { id: 7, name: 'Rodrigo Tavares',initials: 'RT', email: 'rodrigo@tari.rest',        persona: 'Cliente',    projects: 'TARI',               status: 'active', last: 'há 3d' },
  { id: 8, name: 'Ana Beatriz',    initials: 'AB', email: 'ana@volpi.arq',            persona: 'Cliente',    projects: 'Volpi',              status: 'invited', last: 'Aguardando' },
]

const STATUS_DOT: Record<string, { color: string; label: string }> = {
  active:  { color: '#16A34A', label: 'Ativo' },
  invited: { color: '#D97706', label: 'Convidado' },
  inactive:{ color: '#9c9388', label: 'Inativo' },
}

function Avatar({ initials, persona, size = 36 }: { initials: string; persona: string; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: PERSONA_COLOR[persona] || '#5a3a72',
      color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.33, fontWeight: 600, flexShrink: 0, letterSpacing: '0.03em',
    }}>
      {initials}
    </div>
  )
}

function PersonaBadge({ persona }: { persona: string }) {
  const color = PERSONA_COLOR[persona] || '#5a3a72'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', height: 20, padding: '0 8px',
      borderRadius: 9999, fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
      textTransform: 'uppercase', background: `${color}14`, color, border: `1px solid ${color}30`,
      fontFamily: 'var(--font-mono)',
    }}>
      {persona}
    </span>
  )
}

function InviteModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(28,20,16,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{ width: 520, maxWidth: 'calc(100% - 32px)', background: '#f5f2f0', border: '1px solid var(--bone)', borderRadius: 16, boxShadow: '0 24px 60px rgba(15,30,46,.25)', overflow: 'hidden' }}>
        <div style={{ padding: '22px 26px 16px', borderBottom: '1px solid var(--bone-2)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#5a3a72', marginBottom: 6 }}>Workspace Mognar</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 400, color: 'var(--navy-ink)', margin: '0 0 4px', letterSpacing: '-0.01em' }}>
            Convidar <em style={{ fontStyle: 'italic', color: '#5a3a72' }}>usuário</em>
          </h2>
          <p style={{ fontSize: 13, color: 'var(--ink-500)', margin: 0 }}>O convite expira em 48 horas. Um e-mail será enviado automaticamente.</p>
        </div>
        <div style={{ padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-500)', marginBottom: 6, display: 'block' }}>Nome</label>
              <input className="input" placeholder="Nome completo" />
            </div>
            <div>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-500)', marginBottom: 6, display: 'block' }}>E-mail</label>
              <input className="input" type="email" placeholder="email@dominio.com" />
            </div>
          </div>
          <div>
            <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-500)', marginBottom: 6, display: 'block' }}>Persona</label>
            <select className="input" style={{ cursor: 'pointer' }}>
              <option>Admin</option>
              <option>Gestor</option>
              <option>Arquiteto</option>
              <option>Engenheiro</option>
              <option>Cliente</option>
            </select>
          </div>
          <div>
            <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-500)', marginBottom: 6, display: 'block' }}>Projetos</label>
            <select className="input" style={{ cursor: 'pointer' }}>
              <option>TARI — Restaurante</option>
              <option>Iguatemi</option>
              <option>Atelier 21</option>
              <option>Volpi</option>
            </select>
          </div>
        </div>
        <div style={{ padding: '16px 26px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, borderTop: '1px solid var(--bone-2)' }}>
          <p style={{ fontSize: 11, color: 'var(--ink-500)', fontFamily: 'var(--font-mono)', letterSpacing: '.04em', maxWidth: 260, lineHeight: 1.4, margin: 0 }}>
            O usuário receberá um link para definir sua senha e acessar o workspace.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
            <button className="btn btn-sm" style={{ background: '#5a3a72', color: 'white' }}>Enviar convite</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Users() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Todos')
  const [showModal, setShowModal] = useState(false)

  const personas = ['Todos', 'Admin', 'Gestor', 'Arquiteto', 'Engenheiro', 'Cliente']

  const filtered = USERS.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'Todos' || u.persona === filter
    return matchSearch && matchFilter
  })

  const stats = [
    { label: 'Total ativos', value: '7', sub: '+1 nos últimos 30 dias', icon: <UsersIcon size={40} strokeWidth={0.8} /> },
    { label: 'Convites pendentes', value: '1', sub: 'expira em 48h', icon: <Clock size={40} strokeWidth={0.8} /> },
    { label: 'Projetos ativos', value: '4', sub: 'TARI · Iguatemi · Volpi · Atelier 21', icon: <FolderOpen size={40} strokeWidth={0.8} /> },
    { label: 'Logins últimos 7d', value: '42', sub: 'Pico: terça às 09h', icon: <Activity size={40} strokeWidth={0.8} /> },
  ]

  return (
    <Layout breadcrumbs={[{ label: 'Usuários' }, { label: 'Workspace Mognar' }]}>
      <div style={{ padding: '32px 40px', maxWidth: 1200 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 400, color: 'var(--navy-ink)', margin: '0 0 4px', letterSpacing: '-0.01em' }}>
              Usuários <em style={{ fontStyle: 'italic', color: '#5a3a72' }}>—</em> workspace
            </h1>
            <p style={{ fontSize: 13, color: 'var(--ink-500)', margin: 0 }}>8 membros · 5 personas · 1 convite pendente</p>
          </div>
          <button className="btn btn-primary" style={{ background: '#5a3a72' }} onClick={() => setShowModal(true)}>
            <Plus size={16} strokeWidth={2} />
            Convidar usuário
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {stats.map(s => (
            <div key={s.label} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-500)', marginBottom: 8 }}>{s.label}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 42, fontWeight: 400, lineHeight: 1, color: 'var(--navy-ink)', marginBottom: 4, letterSpacing: '-0.01em' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>{s.sub}</div>
              <div style={{ position: 'absolute', right: -10, bottom: -10, color: 'rgba(90,58,114,.06)' }}>{s.icon}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {personas.map(p => (
              <button
                key={p}
                onClick={() => setFilter(p)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6, height: 34, padding: '0 14px',
                  border: `1px solid ${filter === p ? 'rgba(90,58,114,.3)' : 'var(--bone)'}`,
                  background: filter === p ? 'rgba(90,58,114,.08)' : 'white',
                  color: filter === p ? '#5a3a72' : 'var(--navy-ink)',
                  borderRadius: 9999, fontSize: 12, cursor: 'pointer', fontWeight: 500,
                  transition: 'all 150ms',
                }}
              >
                {p}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-400)' }} />
            <input
              className="input"
              style={{ width: 240, paddingLeft: 32 }}
              placeholder="Buscar por nome ou e-mail…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ background: 'white', border: '1px solid var(--bone)', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 2px rgba(29,36,42,.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--bone)', background: '#fbf9f7' }}>
                {['Usuário', 'Persona', 'Projetos', 'Status', 'Último acesso', ''].map((h, i) => (
                  <th key={i} style={{ padding: '11px 16px', textAlign: i === 5 ? 'right' : 'left', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-500)', fontWeight: 500 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => {
                const dot = STATUS_DOT[u.status]
                return (
                  <tr key={u.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--bone-2)' : 'none', transition: 'background 100ms' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#fbf9f7')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar initials={u.initials} persona={u.persona} size={34} />
                        <div>
                          <div style={{ fontSize: 14, color: 'var(--navy-ink)', fontWeight: 500, lineHeight: 1.2 }}>{u.name}</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)', marginTop: 2 }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <PersonaBadge persona={u.persona} />
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', fontSize: 11, color: u.projects === 'Todos os projetos' ? '#5a3a72' : 'var(--ink-700)', fontWeight: u.projects === 'Todos os projetos' ? 600 : 400, letterSpacing: '.04em' }}>
                      {u.projects}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 11, color: dot.color, letterSpacing: '.04em' }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot.color, boxShadow: `0 0 0 3px ${dot.color}28` }} />
                        {dot.label}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)', letterSpacing: '.04em' }}>
                      {u.last}
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <button
                        style={{ background: 'transparent', border: '1px solid var(--bone)', color: 'var(--navy-ink)', height: 28, padding: '0 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', fontWeight: 500, transition: 'all 120ms' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#5a3a72'; e.currentTarget.style.color = '#5a3a72' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--bone)'; e.currentTarget.style.color = 'var(--navy-ink)' }}
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--ink-400)', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.08em' }}>
              Nenhum usuário encontrado
            </div>
          )}
        </div>
      </div>

      {showModal && <InviteModal onClose={() => setShowModal(false)} />}
    </Layout>
  )
}
