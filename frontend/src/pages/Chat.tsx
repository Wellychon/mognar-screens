import { Layout } from '../components/Layout'
import { MessageSquare, Bell, Users, Paperclip, Smile } from 'lucide-react'

export function Chat() {
  return (
    <Layout breadcrumbs={[{ label: 'Chat' }]}>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-8 py-16">
        <div className="max-w-lg w-full text-center">
          {/* Icon */}
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'var(--terracotta-tint)', border: '1px solid var(--terracotta-soft)' }}
          >
            <MessageSquare size={36} style={{ color: 'var(--terracotta)' }} strokeWidth={1.4} />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase mb-4"
            style={{ background: 'var(--bone-2)', color: 'var(--ink-500)', border: '1px solid var(--bone)' }}>
            Em breve
          </div>

          <h1 className="text-[26px] font-semibold tracking-tight mb-3" style={{ color: 'var(--navy-ink)' }}>
            Chat integrado ao projeto
          </h1>
          <p className="text-[14px] leading-relaxed mb-8" style={{ color: 'var(--ink-500)' }}>
            Comunicação centralizada por projeto, com histórico, menções a arquivos e notificações para todos os envolvidos — gestor, equipe e cliente no mesmo fio.
          </p>

          {/* Feature preview cards */}
          <div className="grid grid-cols-3 gap-3 mb-10">
            {[
              { icon: <Users size={16} strokeWidth={1.6} />, label: 'Canais por projeto' },
              { icon: <Paperclip size={16} strokeWidth={1.6} />, label: 'Compartilhamento de arquivos' },
              { icon: <Bell size={16} strokeWidth={1.6} />, label: 'Notificações em tempo real' },
            ].map((f) => (
              <div
                key={f.label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl text-[12px] font-medium"
                style={{ background: 'white', border: '1px solid var(--bone)', color: 'var(--ink-500)' }}
              >
                <span style={{ color: 'var(--ink-400)' }}>{f.icon}</span>
                {f.label}
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            disabled
            className="btn btn-primary opacity-50 cursor-not-allowed"
          >
            <Smile size={15} strokeWidth={1.6} />
            Estamos trabalhando nisso
          </button>
          <p className="text-[12px] mt-3" style={{ color: 'var(--ink-400)' }}>
            Integração com WhatsApp e ClickSign também chegam junto
          </p>
        </div>
      </div>
    </Layout>
  )
}
