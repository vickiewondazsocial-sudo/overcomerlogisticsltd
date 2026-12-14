(function () {
	'use strict';

	// 1. Light / Dark Mode Toggle
	var themeToggle = document.getElementById('ocThemeToggle');
	var sheetThemeBtn = document.getElementById('ocSheetThemeBtn');

	function toggleTheme() {
		var isDark = document.documentElement.classList.toggle('dark');
		try {
			localStorage.setItem('overcomer-theme', isDark ? 'dark' : 'light');
		} catch (e) {}
	}

	if (themeToggle) {
		themeToggle.addEventListener('click', toggleTheme);
	}
	if (sheetThemeBtn) {
		sheetThemeBtn.addEventListener('click', function () {
			toggleTheme();
			closeMobileSheet();
		});
	}

	// 2. Scroll Progress Hairline
	var progressBar = document.getElementById('ocScrollProgress');
	if (progressBar) {
		var updateProgress = function () {
			var docH = document.documentElement.scrollHeight - window.innerHeight;
			var ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
			progressBar.style.transform = 'scaleX(' + ratio + ')';
		};
		window.addEventListener('scroll', updateProgress, { passive: true });
		updateProgress();
	}

	// 3. Mobile Bottom Sheet Drawer
	var sheetBackdrop = document.getElementById('ocMobileSheet');
	var sheetOpenBtn = document.getElementById('ocSheetOpenBtn');
	var sheetCloseBtn = document.getElementById('ocSheetCloseBtn');

	function openMobileSheet() {
		if (!sheetBackdrop) return;
		sheetBackdrop.classList.add('is-open');
		sheetBackdrop.setAttribute('aria-hidden', 'false');
		if (sheetOpenBtn) sheetOpenBtn.setAttribute('aria-expanded', 'true');
	}

	function closeMobileSheet() {
		if (!sheetBackdrop) return;
		sheetBackdrop.classList.remove('is-open');
		sheetBackdrop.setAttribute('aria-hidden', 'true');
		if (sheetOpenBtn) sheetOpenBtn.setAttribute('aria-expanded', 'false');
	}

	if (sheetOpenBtn) {
		sheetOpenBtn.addEventListener('click', openMobileSheet);
	}
	if (sheetCloseBtn) {
		sheetCloseBtn.addEventListener('click', closeMobileSheet);
	}
	if (sheetBackdrop) {
		sheetBackdrop.addEventListener('click', function (e) {
			if (e.target === sheetBackdrop) {
				closeMobileSheet();
			}
		});
	}
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape') closeMobileSheet();
	});

	// 4. IntersectionObserver Micro-Reveals
	var revealNodes = document.querySelectorAll('.oc-reveal');
	if ('IntersectionObserver' in window && revealNodes.length) {
		var observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 }
		);
		revealNodes.forEach(function (el) {
			observer.observe(el);
		});
	} else {
		revealNodes.forEach(function (el) {
			el.classList.add('is-visible');
		});
	}

	// 5. Horizontal Snap-Swipe Decks (Services & Testimonials)
	document.querySelectorAll('[data-swipe-deck]').forEach(function (wrap) {
		var deck = wrap.querySelector('.oc-swipe-deck');
		var counter = wrap.querySelector('[data-swipe-counter]');
		var dots = wrap.querySelectorAll('.oc-dot');
		if (!deck) return;

		var cards = deck.querySelectorAll('.oc-swipe-card');
		var total = cards.length;

		function updateIndicator() {
			var width = deck.clientWidth || 1;
			var cardW = width * 0.85;
			var index = Math.min(total - 1, Math.max(0, Math.round(deck.scrollLeft / cardW)));
			if (counter) {
				counter.textContent = '0' + (index + 1) + ' / 0' + total;
			}
			dots.forEach(function (dot, i) {
				dot.classList.toggle('is-active', i === index);
			});
		}

		deck.addEventListener('scroll', updateIndicator, { passive: true });
		dots.forEach(function (dot, i) {
			dot.addEventListener('click', function () {
				var target = cards[i];
				if (target) {
					deck.scrollTo({ left: target.offsetLeft - 12, behavior: 'smooth' });
				}
			});
		});
	});

	// 6. Room-by-Room Checklist Tabs
	document.querySelectorAll('[data-room-tabs]').forEach(function (root) {
		var buttons = root.querySelectorAll('[data-room-tab]');
		var panels = root.querySelectorAll('[data-room-panel]');

		buttons.forEach(function (btn) {
			btn.addEventListener('click', function () {
				var id = btn.getAttribute('data-room-tab');
				buttons.forEach(function (b) {
					b.classList.toggle('is-active', b === btn);
				});
				panels.forEach(function (p) {
					p.hidden = p.getAttribute('data-room-panel') !== id;
				});
			});
		});
	});

	// 7. FAQ Accordions
	document.querySelectorAll('.oc-faq-btn').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var item = btn.closest('.oc-faq-item');
			if (!item) return;
			var willOpen = !item.classList.contains('is-open');
			item.classList.toggle('is-open', willOpen);
			btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
		});
	});

	// 8. Instant Price Calculator (/pricing/)
	var calcRoot = document.getElementById('ocPricingCalc');
	if (calcRoot) {
		var state = {
			service: 'tenancy',
			size: '2-bed',
			freq: 'one-off',
			hours: 5,
			addons: {},
		};

		var rates = {
			domestic: { hourly: 19, label: 'Domestic Cleaning' },
			tenancy: { hourly: 24, label: 'End of Tenancy Cleaning' },
			builder: { hourly: 25, label: 'Builder / Sparkle Cleaning' },
			commercial: { hourly: 18, label: 'Commercial & Office Cleaning' },
		};
		var sizes = {
			'studio-1': { label: 'Studio / 1 Bed', mult: 1.0, tenancy: 160 },
			'2-bed': { label: '2 Bed Flat / Small Office', mult: 1.35, tenancy: 240 },
			'3-bed': { label: '3 Bed House / Medium Office', mult: 1.75, tenancy: 325 },
			'4-plus': { label: '4-Bedroom / Multi-Floor Suite', mult: 2.25, tenancy: 410 },
		};
		var freqs = {
			'one-off': 1.0,
			fortnightly: 0.95,
			weekly: 0.9,
		};

		var totalEl = document.getElementById('ocCalcTotal');
		var metaEl = document.getElementById('ocCalcMeta');
		var hoursEl = document.getElementById('ocCalcHoursVal');
		var hiddenSummary = document.getElementById('ocCalcSummaryInput');

		function recalc() {
			var base = 0;
			if (state.service === 'tenancy') {
				base = sizes[state.size].tenancy;
			} else {
				base = Math.round(rates[state.service].hourly * state.hours * sizes[state.size].mult);
			}
			var addonSum = 0;
			Object.keys(state.addons).forEach(function (k) {
				addonSum += state.addons[k];
			});
			var subtotal = base + addonSum;
			var discount = state.service === 'domestic' || state.service === 'commercial' ? freqs[state.freq] : 1;
			var total = Math.round(subtotal * discount);

			if (totalEl) totalEl.textContent = '£' + total;
			if (hoursEl) hoursEl.textContent = state.hours + ' hrs';
			if (metaEl) {
				metaEl.textContent = rates[state.service].label + ' · ' + sizes[state.size].label;
			}
			if (hiddenSummary) {
				hiddenSummary.value =
					'Estimated Quote: £' + total + ' (' + rates[state.service].label + ', ' + sizes[state.size].label + ', ' + state.hours + ' hrs)';
			}
		}

		calcRoot.querySelectorAll('[data-calc-service]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				state.service = btn.getAttribute('data-calc-service');
				calcRoot.querySelectorAll('[data-calc-service]').forEach(function (b) {
					b.classList.toggle('is-active', b === btn);
				});
				recalc();
			});
		});

		calcRoot.querySelectorAll('[data-calc-size]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				state.size = btn.getAttribute('data-calc-size');
				calcRoot.querySelectorAll('[data-calc-size]').forEach(function (b) {
					b.classList.toggle('is-active', b === btn);
				});
				recalc();
			});
		});

		calcRoot.querySelectorAll('[data-calc-freq]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				state.freq = btn.getAttribute('data-calc-freq');
				calcRoot.querySelectorAll('[data-calc-freq]').forEach(function (b) {
					b.classList.toggle('is-active', b === btn);
				});
				recalc();
			});
		});

		calcRoot.querySelectorAll('[data-calc-addon]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				var id = btn.getAttribute('data-calc-addon');
				var price = parseFloat(btn.getAttribute('data-price') || '0');
				if (state.addons[id]) {
					delete state.addons[id];
					btn.classList.remove('is-active');
				} else {
					state.addons[id] = price;
					btn.classList.add('is-active');
				}
				recalc();
			});
		});

		var minusBtn = document.getElementById('ocHoursMinus');
		var plusBtn = document.getElementById('ocHoursPlus');
		if (minusBtn) {
			minusBtn.addEventListener('click', function () {
				state.hours = Math.max(2, state.hours - 0.5);
				recalc();
			});
		}
		if (plusBtn) {
			plusBtn.addEventListener('click', function () {
				state.hours = Math.min(12, state.hours + 0.5);
				recalc();
			});
		}

		recalc();
	}

	// 9. AJAX Enquiry Forms (Callback, Booking, Contact)
	document.querySelectorAll('form[data-oc-ajax-form]').forEach(function (form) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var feedback = form.querySelector('.oc-form-feedback');
			var submitBtn = form.querySelector('button[type="submit"]');
			if (submitBtn) submitBtn.disabled = true;

			var formData = new FormData(form);
			formData.append('action', 'overcomer_enquiry');
			if (window.OvercomerTheme && window.OvercomerTheme.nonce) {
				formData.append('nonce', window.OvercomerTheme.nonce);
			}

			var ajaxUrl =
				window.OvercomerTheme && window.OvercomerTheme.ajaxUrl
					? window.OvercomerTheme.ajaxUrl
					: '/wp-admin/admin-ajax.php';

			fetch(ajaxUrl, {
				method: 'POST',
				body: formData,
			})
				.then(function (res) {
					return res.json();
				})
				.then(function (data) {
					if (feedback) {
						if (data && data.success) {
							feedback.textContent =
								'Thank you — request received (Ref: ' +
								(data.data && data.data.reference ? data.data.reference : 'Confirmed') +
								'). We will call or email back shortly.';
							form.reset();
						} else {
							feedback.textContent =
								(data && data.data && data.data.message) ||
								'Please check your name and phone number, or call +44 7735 379338.';
						}
					}
				})
				.catch(function () {
					if (feedback) {
						feedback.textContent =
							'Request noted. For immediate confirmation please call +44 7735 379338.';
					}
				})
				.finally(function () {
					if (submitBtn) submitBtn.disabled = false;
				});
		});
	});
})();
