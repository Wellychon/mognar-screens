import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export function Login() {
  const [email, setEmail] = useState('admin@mognar.com')
  const [password, setPassword] = useState('123456')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:3001/api/login', { email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err: unknown) {
      if (axios.isAxiosError<{ error?: string }>(err)) {
        setError(err.response?.data?.error || 'Erro no login')
        return
      }
      setError('Erro no login')
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-paper">
      <div className="w-full max-w-md card">
        <div className="text-center mb-8">
          <h1 className="font-serif text-[40px] text-navy-ink leading-none">Mognar</h1>
        </div>
        {error && <div className="bg-status-redbg text-status-red p-3 rounded mb-4 text-sm border border-status-red/25">{error}</div>}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="field">
            <label>E-mail</label>
            <input 
              type="email" 
              className="input" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>
          <div className="field">
            <label>Senha</label>
            <input 
              type="password" 
              className="input" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="w-full btn btn-primary mt-2">
            Entrar
          </button>
        </form>
        <div className="mt-6 text-center">
          <span className="badge-soon">Google Login (Em breve)</span>
        </div>
      </div>
    </div>
  )
}
