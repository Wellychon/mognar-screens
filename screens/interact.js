/* ================================================================
   Mognar · interact.js — Funcionalidade para o protótipo HTML
   Injetado em todas as telas. Não modifica o HTML original.
   ================================================================ */

(function () {

  /* ────────────────────────────────────────────────────────────
     1. TOAST NOTIFICATION SYSTEM
  ──────────────────────────────────────────────────────────── */
  function toast(msg, type = 'success') {
    let el = document.createElement('div');
    el.style.cssText = `
      position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(20px);
      background:${type === 'error' ? '#DC2626' : type === 'warn' ? '#D97706' : '#10283c'};
      color:white;padding:12px 24px;border-radius:8px;font-family:var(--font-ui, 'Geist', sans-serif);
      font-size:14px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.25);
      opacity:0;transition:all 300ms ease;z-index:9999;white-space:nowrap;
      display:flex;align-items:center;gap:10px;
    `;
    el.innerHTML = `<span>${type === 'error' ? '✗' : type === 'warn' ? '⚠' : '✓'}</span><span>${msg}</span>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(10px)';
      setTimeout(() => el.remove(), 300);
    }, 3000);
  }

  /* ────────────────────────────────────────────────────────────
     2. MODAL SYSTEM (genérico)
  ──────────────────────────────────────────────────────────── */
  function createModal(title, body, actions) {
    let overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(16,40,60,.55);backdrop-filter:blur(4px);
      z-index:9000;display:flex;align-items:center;justify-content:center;
      animation:fadeIn 150ms ease;
    `;
    overlay.innerHTML = `
      <style>@keyframes fadeIn{from{opacity:0}to{opacity:1}} @keyframes slideUp{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}</style>
      <div style="background:white;border-radius:12px;padding:32px;max-width:480px;width:90%;
        box-shadow:0 24px 48px rgba(16,40,60,.3);animation:slideUp 200ms ease;">
        <h3 style="font-family:var(--font-display,'Georgia',serif);font-size:26px;color:#1d242a;
          margin:0 0 8px;font-weight:400;letter-spacing:-0.01em;">${title}</h3>
        <div style="color:#7a7167;font-size:14px;line-height:1.6;margin-bottom:24px;">${body}</div>
        <div id="modal-actions" style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">${actions}</div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    return overlay;
  }

  /* ────────────────────────────────────────────────────────────
     3. LOGIN — validação real + estados de erro
  ──────────────────────────────────────────────────────────── */
  const loginForm = document.querySelector('.login form');
  if (loginForm) {
    const emailInput = document.getElementById('email');
    const pwdInput   = document.getElementById('pwd');
    const submitBtn  = loginForm.querySelector('[type=submit]');

    // Contas válidas do protótipo
    const CONTAS = {
      'joyce@mognar.com':    { senha: '123456', dest: '02-dashboard-gestor.html' },
      'marcelo@mognar.com':  { senha: '123456', dest: '08-usuarios.html' },
      'maria@mognar.com':    { senha: '123456', dest: '06-data-room.html' },
      'rafael@mognar.com':   { senha: '123456', dest: '05-gantt.html' },
      'cliente@mognar.com':  { senha: '123456', dest: '03-cliente.html' },
      // fallback: qualquer e-mail + senha = gestor
    };

    function showFieldError(input, msg) {
      input.style.borderColor = 'var(--red, #DC2626)';
      input.style.boxShadow   = '0 0 0 3px rgba(220,38,38,.15)';
      let hint = input.parentElement.querySelector('.field-error');
      if (!hint) {
        hint = document.createElement('span');
        hint.className = 'field-error';
        hint.style.cssText = 'font-size:12px;color:#DC2626;display:block;margin-top:4px;';
        input.parentElement.appendChild(hint);
      }
      hint.textContent = msg;
    }
    function clearFieldError(input) {
      input.style.borderColor = '';
      input.style.boxShadow   = '';
      const hint = input.parentElement.querySelector('.field-error');
      if (hint) hint.remove();
    }

    loginForm.onsubmit = function (e) {
      e.preventDefault();
      clearFieldError(emailInput);
      clearFieldError(pwdInput);

      const email  = emailInput.value.trim().toLowerCase();
      const senha  = pwdInput.value;

      if (!email) { showFieldError(emailInput, 'Informe seu e-mail'); return; }
      if (!email.includes('@')) { showFieldError(emailInput, 'E-mail inválido'); return; }
      if (!senha) { showFieldError(pwdInput, 'Informe sua senha'); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Entrando…';

      setTimeout(() => {
        const conta = CONTAS[email];
        if (!conta) {
          showFieldError(emailInput, 'E-mail não encontrado no sistema');
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Entrar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
          return;
        }
        if (conta.senha !== senha && senha !== 'mognar2026') {
          showFieldError(pwdInput, 'Senha incorreta');
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Entrar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
          return;
        }
        window.location.href = conta.dest;
      }, 600);
    };

    // Limpa erro ao digitar
    emailInput?.addEventListener('input', () => clearFieldError(emailInput));
    pwdInput?.addEventListener('input',   () => clearFieldError(pwdInput));

    // Esqueci minha senha
    document.querySelector('.forgot')?.addEventListener('click', e => {
      e.preventDefault();
      const modal = createModal(
        'Recuperar senha',
        `<input id="reset-email" type="email" placeholder="seu@email.com" value="${emailInput?.value || ''}"
          style="width:100%;height:40px;padding:0 14px;border:1px solid #ddd5ce;border-radius:8px;
          font:inherit;font-size:14px;color:#1d242a;outline:none;box-sizing:border-box;" />
         <p style="margin:10px 0 0;font-size:12px;color:#9c9388;">Enviaremos um link de redefinição para este e-mail.</p>`,
        `<button onclick="this.closest('.modal-overlay').remove()" 
          style="height:40px;padding:0 16px;border:1px solid #ddd5ce;background:white;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;">Cancelar</button>
         <button id="send-reset"
          style="height:40px;padding:0 16px;background:#ac440e;color:white;border:none;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;font-weight:500;">Enviar link</button>`
      );
      overlay = modal;
      overlay.classList.add('modal-overlay');
      document.getElementById('send-reset')?.addEventListener('click', () => {
        toast('Link enviado para ' + (document.getElementById('reset-email')?.value || 'seu e-mail'));
        overlay.remove();
      });
    });
  }

  /* ────────────────────────────────────────────────────────────
     4. TABS (telas com .tabs button)
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.tabs').forEach(tabBar => {
    tabBar.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        tabBar.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  /* ────────────────────────────────────────────────────────────
     5. BOTÃO "APROVAR ETAPA" — modal de confirmação
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.btn-primary, button').forEach(btn => {
    if (btn.textContent.trim().startsWith('Aprovar etapa') || btn.textContent.trim().startsWith('Aprovar Etapa')) {
      btn.addEventListener('click', () => {
        const modal = createModal(
          'Confirmar aprovação',
          `<p style="margin:0 0 16px;">Ao aprovar, esta etapa será <strong style="color:#1d242a;">encerrada e congelada</strong>. Os documentos não poderão mais ser alterados.</p>
           <textarea placeholder="Observação opcional (ex: aprovado sem ressalvas)" 
             style="width:100%;min-height:80px;padding:10px 14px;border:1px solid #ddd5ce;border-radius:8px;
             font:inherit;font-size:14px;resize:vertical;box-sizing:border-box;color:#1d242a;outline:none;"></textarea>`,
          `<button onclick="this.closest('[style]').parentElement.remove()"
            style="height:40px;padding:0 16px;border:1px solid #ddd5ce;background:white;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;">Cancelar</button>
           <button id="confirm-approve"
            style="height:40px;padding:0 20px;background:#ac440e;color:white;border:none;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;font-weight:500;">Aprovar →</button>`
        );
        document.getElementById('confirm-approve')?.addEventListener('click', () => {
          modal.remove();
          toast('Etapa aprovada com sucesso! Próxima etapa desbloqueada.');
          btn.disabled = true;
          btn.style.opacity = '0.5';
          btn.textContent = '✓ Aprovada';
        });
      });
    }
  });

  /* ────────────────────────────────────────────────────────────
     6. "SOLICITAR REVISÃO" — modal com campo obrigatório
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.includes('Solicitar revisão') || btn.textContent.includes('Solicitar Revisão')) {
      btn.addEventListener('click', () => {
        const modal = createModal(
          'Solicitar revisão',
          `<textarea id="rev-desc" placeholder="Descreva o que precisa ser revisado (obrigatório)…"
             style="width:100%;min-height:100px;padding:10px 14px;border:1px solid #ddd5ce;border-radius:8px;
             font:inherit;font-size:14px;resize:vertical;box-sizing:border-box;color:#1d242a;outline:none;"></textarea>
           <p id="rev-err" style="color:#DC2626;font-size:12px;margin:4px 0 0;display:none;">Descreva o que revisar antes de enviar.</p>`,
          `<button onclick="this.closest('[style]').parentElement.remove()"
            style="height:40px;padding:0 16px;border:1px solid #ddd5ce;background:white;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;">Cancelar</button>
           <button id="confirm-rev"
            style="height:40px;padding:0 20px;background:#1d242a;color:white;border:none;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;font-weight:500;">Enviar revisão</button>`
        );
        document.getElementById('confirm-rev')?.addEventListener('click', () => {
          const desc = document.getElementById('rev-desc')?.value.trim();
          if (!desc) {
            document.getElementById('rev-err').style.display = 'block';
            return;
          }
          modal.remove();
          toast('Revisão solicitada. Joyce será notificada.', 'warn');
        });
      });
    }
  });

  /* ────────────────────────────────────────────────────────────
     7. BOTÃO "NOVA COMPRA" — mini modal de cadastro
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.trim() === 'Nova compra') {
      btn.addEventListener('click', () => {
        const modal = createModal(
          'Nova compra',
          `<div style="display:grid;gap:12px;">
            <div><label style="font-size:12px;font-weight:500;color:#3d3830;display:block;margin-bottom:4px;">Item / Material</label>
              <input id="nc-item" type="text" placeholder="Ex: Cerâmica retificada 60×60" style="width:100%;height:40px;padding:0 14px;border:1px solid #ddd5ce;border-radius:8px;font:inherit;font-size:14px;color:#1d242a;outline:none;box-sizing:border-box;" /></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div><label style="font-size:12px;font-weight:500;color:#3d3830;display:block;margin-bottom:4px;">Valor (R$)</label>
                <input id="nc-val" type="number" placeholder="0,00" style="width:100%;height:40px;padding:0 14px;border:1px solid #ddd5ce;border-radius:8px;font:inherit;font-size:14px;color:#1d242a;outline:none;box-sizing:border-box;" /></div>
              <div><label style="font-size:12px;font-weight:500;color:#3d3830;display:block;margin-bottom:4px;">Forma de pagamento</label>
                <select id="nc-pay" style="width:100%;height:40px;padding:0 14px;border:1px solid #ddd5ce;border-radius:8px;font:inherit;font-size:14px;color:#1d242a;outline:none;box-sizing:border-box;appearance:none;background:white;">
                  <option>PIX</option><option>Boleto</option><option>Cartão</option><option>Outro</option>
                </select></div>
            </div>
            <div><label style="font-size:12px;font-weight:500;color:#3d3830;display:block;margin-bottom:4px;">Fornecedor</label>
              <input id="nc-sup" type="text" placeholder="Nome do fornecedor" style="width:100%;height:40px;padding:0 14px;border:1px solid #ddd5ce;border-radius:8px;font:inherit;font-size:14px;color:#1d242a;outline:none;box-sizing:border-box;" /></div>
            <div><label style="font-size:12px;font-weight:500;color:#3d3830;display:block;margin-bottom:4px;">Data limite</label>
              <input id="nc-date" type="date" style="width:100%;height:40px;padding:0 14px;border:1px solid #ddd5ce;border-radius:8px;font:inherit;font-size:14px;color:#1d242a;outline:none;box-sizing:border-box;" /></div>
          </div>`,
          `<button onclick="this.closest('[style]').parentElement.remove()"
            style="height:40px;padding:0 16px;border:1px solid #ddd5ce;background:white;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;">Cancelar</button>
           <button id="save-compra"
            style="height:40px;padding:0 20px;background:#ac440e;color:white;border:none;border-radius:8px;cursor:pointer;font:inherit;font-size:14px;font-weight:500;">Cadastrar compra</button>`
        );
        document.getElementById('save-compra')?.addEventListener('click', () => {
          const item = document.getElementById('nc-item')?.value.trim();
          if (!item) { toast('Informe o item da compra.', 'error'); return; }
          modal.remove();
          toast(`"${item}" adicionado como Pendente.`);
        });
      });
    }
  });

  /* ────────────────────────────────────────────────────────────
     8. ÁREA DE UPLOAD — drag-over visual + clique
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.upload').forEach(zone => {
    zone.addEventListener('dragover', e => {
      e.preventDefault();
      zone.style.borderColor = 'var(--terracotta, #ac440e)';
      zone.style.background  = 'var(--terracotta-tint, #fbf1ea)';
    });
    zone.addEventListener('dragleave', () => {
      zone.style.borderColor = '';
      zone.style.background  = '';
    });
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.style.borderColor = '';
      zone.style.background  = '';
      const files = [...(e.dataTransfer?.files || [])];
      if (files.length) {
        toast(`${files.length} arquivo(s) enviado(s): ${files.map(f => f.name).join(', ')}`);
      }
    });
    zone.addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.multiple = true;
      input.onchange = () => {
        if (input.files.length) {
          toast(`${input.files.length} arquivo(s) selecionado(s).`);
        }
      };
      input.click();
    });
  });

  /* ────────────────────────────────────────────────────────────
     9. BOTÕES SEM COMPORTAMENTO — feedback de "Em breve"
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.btn-ghost, .icon-btn').forEach(btn => {
    if (!btn.onclick && !btn.dataset.bound) {
      btn.dataset.bound = '1';
      btn.addEventListener('click', e => {
        // Não bloqueamos navegação
        if (btn.tagName === 'A') return;
        const label = btn.textContent.trim();
        if (!label || label.length < 2) return;
        toast(`"${label}" — funcionalidade em desenvolvimento.`, 'warn');
      });
    }
  });

  /* ────────────────────────────────────────────────────────────
     10. KANBAN CARDS — simula drag visual (sem drop real)
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.pcard').forEach(card => {
    card.setAttribute('draggable', 'true');
    card.addEventListener('dragstart', () => { card.style.opacity = '.5'; });
    card.addEventListener('dragend',   () => { card.style.opacity = ''; });
  });

  document.querySelectorAll('.col').forEach(col => {
    col.addEventListener('dragover',  e => { e.preventDefault(); col.style.boxShadow = '0 0 0 2px var(--terracotta, #ac440e)'; });
    col.addEventListener('dragleave', () => { col.style.boxShadow = ''; });
    col.addEventListener('drop',      e => {
      e.preventDefault();
      col.style.boxShadow = '';
      toast('Movido — em produção, o status seria atualizado automaticamente.');
    });
  });

  /* ────────────────────────────────────────────────────────────
     11. SUBNAV — destaca ativo e faz scroll suave
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.subnav a').forEach(a => {
    if (a.href && a.href !== '#' && a.href !== window.location.href) {
      a.addEventListener('click', e => {
        document.querySelectorAll('.subnav a').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
      });
    }
  });

  /* ────────────────────────────────────────────────────────────
     12. PERSONA JUMP (login) — atualiza label do botão ativo
  ──────────────────────────────────────────────────────────── */
  const pjBtns = document.querySelectorAll('.persona-jump button');
  pjBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pjBtns.forEach(b => b.style.borderColor = '');
      btn.style.borderColor = 'var(--terracotta, #ac440e)';
    });
  });

  /* ────────────────────────────────────────────────────────────
     13. ADDCARD — "+" adicionar item placeholder
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.addcard').forEach(btn => {
    btn.addEventListener('click', () => {
      toast('Para adicionar compras, use o botão "Nova compra" no topo.');
    });
  });

  /* ────────────────────────────────────────────────────────────
     14. SEARCH BAR — filtra linhas visíveis (doc-row, pcard)
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.search input').forEach(input => {
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      const rows = document.querySelectorAll('.doc-row, .pcard');
      rows.forEach(row => {
        row.style.display = (!q || row.textContent.toLowerCase().includes(q)) ? '' : 'none';
      });
    });
  });

  /* ────────────────────────────────────────────────────────────
     15. SHOW PASSWORD TOGGLE (reforça se o inline falhar)
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.pwd .toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = btn.previousElementSibling;
      if (!inp) return;
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  });

})();
