// Minimal smooth-scroll and active chip logic
(function () {
	const nav = document.querySelector('.chips');
	const snap = document.getElementById('snap');
	if (!nav || !snap) return;

	const chips = Array.from(nav.querySelectorAll('.chip'));
	const sections = Array.from(snap.querySelectorAll('.page')).filter(s => s.id);
	const idToSection = Object.fromEntries(sections.map(s => [s.id, s]));

	function setActive(id) {
		chips.forEach(c => c.classList.toggle('active', c.getAttribute('data-target') === id));
	}

	nav.addEventListener('click', (e) => {
		const btn = e.target.closest('.chip');
		if (!btn) return;
		const id = btn.getAttribute('data-target');
		const sec = idToSection[id];
		if (!sec) return;
		sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
		history.replaceState(null, '', `#${id}`);
		setActive(id);
	});

	// Update active on scroll
	let ticking = false;
	function onScroll() {
		if (ticking) return; ticking = true;
		requestAnimationFrame(() => {
			const top = snap.getBoundingClientRect().top;
			let best = null, bestDist = Infinity;
			for (const s of sections) {
				const d = Math.abs(s.getBoundingClientRect().top - top);
				if (d < bestDist) { bestDist = d; best = s; }
			}
			if (best) setActive(best.id);
			ticking = false;
		});
	}
	snap.addEventListener('scroll', onScroll, { passive: true });

	// Initial state
	const initial = (location.hash || '').slice(1);
	if (initial && idToSection[initial]) {
		idToSection[initial].scrollIntoView({ behavior: 'smooth', block: 'start' });
		setActive(initial);
	} else if (sections[0]) {
		setActive(sections[0].id);
	}
})();
