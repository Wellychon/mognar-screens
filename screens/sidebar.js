/* Mognar sidebar partial — inject by setting data-* on <body>:
   data-persona="gestor|admin|arq|eng|cli"
   data-active="dashboard|projetos|usuarios|perfil"
   data-user="Joyce|Marcelo|Maria Laura|Rafael|Cliente TARI"
   The script reads these and renders the sidebar into #sidebar-root.
*/
(function () {
  const personas = {
    gestor:  { label: "Gestor",     name: "Joyce",       initials: "JL", accent: "gestor",  fullName: "Joyce Lima" },
    admin:   { label: "Admin",      name: "Marcelo",     initials: "MS", accent: "admin",   fullName: "Marcelo Souza" },
    arq:     { label: "Arquiteto",  name: "Maria Laura", initials: "ML", accent: "arq",     fullName: "Maria Laura" },
    eng:     { label: "Engenheiro", name: "Rafael",      initials: "RN", accent: "eng",     fullName: "Rafael Nunes" },
    cli:     { label: "Cliente",    name: "TARI",        initials: "RT", accent: "cli",     fullName: "Rodrigo · TARI" },
  };
  const I = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
    docs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  };

  const persona = document.body.dataset.persona || "gestor";
  const active  = document.body.dataset.active || "dashboard";
  const p = personas[persona];

  const navItems = [
    { id: "dashboard", label: "Dashboard",  icon: I.grid,    href: "02-dashboard-gestor.html" },
    { id: "projetos",  label: "Projetos",   icon: I.folder,  href: "04-etapas.html", count: "4" },
    { id: "cronograma",label: "Cronograma", icon: I.cal,     href: "05-gantt.html" },
    { id: "documentos",label: "Documentos", icon: I.docs,    href: "06-data-room.html" },
    { id: "compras",   label: "Compras",    icon: I.cart,    href: "07-compras.html" },
    { id: "usuarios",  label: "Usuários",   icon: I.users,   href: "08-usuarios.html", adminOnly: true },
  ];

  let navHtml = "";
  navHtml += `<div class="nav-section">Trabalho</div>`;
  navItems.forEach((n) => {
    if (n.adminOnly && persona !== "admin") return;
    const cls = active === n.id ? "nav-item active" : "nav-item";
    const count = n.count ? `<span class="count">${n.count}</span>` : "";
    navHtml += `<a class="${cls}" href="${n.href}">${n.icon}<span>${n.label}</span>${count}</a>`;
  });
  navHtml += `<div class="nav-sep"></div>`;
  navHtml += `<div class="nav-section">Em breve</div>`;
  navHtml += `<a class="nav-item" href="09-em-breve.html">${I.chat}<span>Chat</span><span class="soon-tag">Em breve</span></a>`;
  navHtml += `<div class="nav-sep"></div>`;
  navHtml += `<a class="nav-item" href="#">${I.user}<span>Perfil</span></a>`;

  const sidebar = `
    <aside class="sidebar">
      <div class="logo"><a href="index.html" style="color:inherit;text-decoration:none;display:flex;align-items:baseline;gap:2px;">Mognar<em>.</em></a></div>
      <nav>${navHtml}</nav>
      <div class="foot">
        <div class="av av-lg ${p.accent}">${p.initials}</div>
        <div class="who">${p.name}<small>${p.label}</small></div>
        <a class="logout" href="01-login.html" title="Sair">${I.logout}</a>
      </div>
    </aside>
  `;
  const root = document.getElementById("sidebar-root");
  if (root) {
    root.outerHTML = sidebar;
    document.body.classList.add("persona-" + p.accent);
  }
})();
