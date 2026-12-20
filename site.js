{
  const ico = {
    grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
    check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    risk: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17.5v.01"/>',
    site: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5"/>',
    cycle: '<path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18 2v4h-4M6 22v-4h4"/>'
  };
  const svg = i => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[i]}</svg>`;

  // The first two are shown as featured cards, the rest as a compact list.
  const svc = [
    ['grid', 'Control framework design', 'A control set organized by domain, from governance and access to network, platform and vendor management, with owners, frequencies and evidence defined for each control.'],
    ['check', 'Audit readiness', 'Evidence organized, documentation gaps triaged and control ownership made formal in the weeks before your auditor arrives.'],
    ['search', 'Gap analysis', 'Reverse-coverage checks that show which requirements in a standard have no control behind them, so nothing surprises you in fieldwork.'],
    ['doc', 'Policies and procedures', 'A consistent, numbered policy and procedure library written to match how your teams actually operate.'],
    ['risk', 'Risk management', 'A working risk register and governance operating model that leadership can review and act on.'],
    ['site', 'Physical security assessment', 'Data center and facility assessments from someone who has run them: entry control, surveillance, visitor handling and the evidence auditors expect.'],
    ['cycle', 'Compliance as a service', 'Ongoing program management after the audit: control monitoring, evidence collection and reporting on a regular cadence.']
  ];
  document.getElementById('svc-main').innerHTML = svc.slice(0, 2).map(([i, t, d]) =>
    `<div class="feature" data-reveal>${svg(i)}<h3>${t}</h3><p>${d}</p></div>`).join('');
  document.getElementById('svc-more').innerHTML = svc.slice(2).map(([i, t, d]) =>
    `<li data-reveal>${svg(i)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('');

  const steps = [
    ['Assess', 'Review what exists today: policies, controls, evidence and the audits on your calendar.'],
    ['Design', 'Build the control framework and assign an owner to every control.'],
    ['Map', 'Crosswalk each control to your frameworks and close the gaps the mapping exposes.'],
    ['Prepare', 'Assemble evidence and walk owners through what the auditor will ask.'],
    ['Run', 'Keep the program current between audits, or hand it to your team.']
  ];
  document.getElementById('steps').innerHTML = steps.map(([t, d]) => `<li data-reveal><h3>${t}</h3><p>${d}</p></li>`).join('');

  document.getElementById('yr').textContent = new Date().getFullYear();

  // Fade sections in as they scroll into view. Without this script, or with reduced motion, everything is simply shown.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reveal');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
  }
}
