import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) { setErr('Preencha e-mail e senha.'); return; }
    onLogin({ email });
  }

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{minHeight:'60vh'}}>
      <div className="card p-4" style={{width:360}}>
        <h5 className="card-title mb-3">Entrar</h5>
        {err && <div className="alert alert-danger py-1">{err}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Senha</label>
            <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          <div className="d-grid gap-2">
            <button className="btn btn-primary" type="submit">Entrar</button>
            <button type="button" className="btn btn-outline-secondary" onClick={()=>{setEmail('demo@demo.com'); setPassword('demo');}}>Preencher demo</button>
          </div>
        </form>
      </div>
    </div>
  );
}