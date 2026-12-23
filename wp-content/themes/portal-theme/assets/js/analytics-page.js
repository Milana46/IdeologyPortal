(function () {
	var modal = document.getElementById('analytics-task-modal');
	var shell = modal ? modal.querySelector('.analytics-modal__shell') : null;
	var backdrop = modal ? modal.querySelector('.analytics-modal__backdrop') : null;

	function closeModal() {
		if (!modal) {
			return;
		}
		modal.hidden = true;
		if (shell) {
			shell.innerHTML = '';
		}
		document.body.style.overflow = '';
	}

	function openModal(taskId) {
		if (!modal || !shell || !taskId) {
			return;
		}
		var tmpl = document.getElementById('analytics-task-detail-' + taskId);
		if (!tmpl || !tmpl.content) {
			return;
		}
		shell.innerHTML = '';
		shell.appendChild(tmpl.content.cloneNode(true));
		modal.hidden = false;
		document.body.style.overflow = 'hidden';
		var closeBtn = shell.querySelector('.analytics-modal__close');
		if (closeBtn) {
			closeBtn.addEventListener('click', closeModal);
		}
	}

	document.addEventListener('click', function (e) {
		var btn = e.target.closest('.analytics-task-card__show');
		if (!btn) {
			return;
		}
		e.preventDefault();
		var card = btn.closest('.analytics-task-card');
		openModal(card ? card.getAttribute('data-task-id') : '');
	});

	if (backdrop) {
		backdrop.addEventListener('click', closeModal);
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && modal && !modal.hidden) {
			closeModal();
		}
	});

	var params = new URLSearchParams(window.location.search);
	var taskId = params.get('open_task');
	if (taskId) {
		var taskCard = document.getElementById('analytics-task-' + taskId);
		if (taskCard && taskCard.scrollIntoView) {
			taskCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
		}
		openModal(taskId);
	}

	var filters = document.querySelector('.analytics-org-filters');
	if (!filters) {
		return;
	}

	var buttons = filters.querySelectorAll('.analytics-org-filter');
	var cards = document.querySelectorAll('.analytics-task-card');
	var empty = document.querySelector('.analytics-org-empty');
	var current = 'all';

	function apply() {
		var visible = 0;
		cards.forEach(function (card) {
			var show = current === 'all' || (card.getAttribute('data-org') || '') === current;
			card.classList.toggle('is-org-hidden', !show);
			if (show) {
				visible += 1;
			}
		});
		buttons.forEach(function (btn) {
			var on = btn.getAttribute('data-org') === current;
			btn.classList.toggle('is-active', on);
			btn.setAttribute('aria-pressed', on ? 'true' : 'false');
		});
		if (empty) {
			empty.hidden = cards.length === 0 || visible > 0;
		}
	}

	buttons.forEach(function (btn) {
		btn.addEventListener('click', function () {
			current = btn.getAttribute('data-org') || 'all';
			apply();
		});
	});
})();
