/***************************************************
==================== JS INDEX ======================
****************************************************
01. PreLoader Js
02. Nice Select Js
03. Sticky Header Js
04. Offcanvas Js
05. Search Js
06. Common Js (data-bg-img / data-width)
07. Smooth Scroll Js
08. Back To Top Js
09. Swiper Js
10. Masonry & Filter Js
11. Video & Gallery Popup Js
12. Wow Js
13. Shop: Cart Quantity & Price Filter Js
14. Counter Js
15. Header Height Js
16. Mobile Menu Js
17. One Page Menu Js
18. Instant Estimate Js
19. Shop: Grid / List View Js
20. Offer Code Copy Js
21. Service Area ZIP Checker Js
22. Home Variant Widgets Js (index-2/3/4)
23. Commercial Demo Widgets Js (index-5)
****************************************************/

(function ($) {
	"use strict";

	var windowOn = $(window);

	////////////////////////////////////////////////////
	// 01. PreLoader Js
	windowOn.on("load", function () {
		$(".tc-loading").fadeOut(500);
	});

	////////////////////////////////////////////////////
	// 02. Nice Select Js
	$("select").niceSelect();

	////////////////////////////////////////////////////
	// 03. Sticky Header Js
	// sticky header shows only while scrolling up
	var lastScrollTop = 0;
	windowOn.on("scroll", function () {
		var scrollTop = windowOn.scrollTop();
		var header = $("#header-sticky");
		if (scrollTop < 400) {
			header.removeClass("header-sticky tc-sticky-hide");
		} else if (!header.hasClass("header-sticky")) {
			header.addClass("header-sticky tc-sticky-hide");
		} else if (scrollTop > lastScrollTop + 5) {
			header.addClass("tc-sticky-hide");
		} else if (scrollTop < lastScrollTop - 5) {
			header.removeClass("tc-sticky-hide");
		}
		if (Math.abs(scrollTop - lastScrollTop) > 5) {
			lastScrollTop = scrollTop;
		}
	});

	////////////////////////////////////////////////////
	// 04. Offcanvas Js
	$(".tc-menu-bar").on("click", function () {
		$(".tcoffcanvas").addClass("opened");
		$(".body-overlay").addClass("apply");
	});
	$(".close-btn, .body-overlay").on("click", function () {
		$(".tcoffcanvas").removeClass("opened");
		$(".body-overlay").removeClass("apply");
	});

	////////////////////////////////////////////////////
	// 05. Search Js
	$(".search-open-btn").on("click", function () {
		$(".search__popup").addClass("search-opened");
	});
	$(".search-close-btn").on("click", function () {
		$(".search__popup").removeClass("search-opened");
	});

	////////////////////////////////////////////////////
	// 06. Common Js (data-bg-img / data-width)
	$("[data-bg-img]").each(function () {
		$(this).css(
			"background-image",
			"url(" + $(this).attr("data-bg-img") + ")",
		);
	});

	$("[data-width]").each(function () {
		$(this).css("width", $(this).attr("data-width"));
	});

	////////////////////////////////////////////////////
	// 07. Smooth Scroll Js
	$(".smooth a").on("click", function (event) {
		var target = $(this.getAttribute("href"));
		if (target.length) {
			event.preventDefault();
			$("html, body").stop().animate({
				scrollTop: target.offset().top - 80
			}, 1500);
		}
	});

	$(document).on("click", "[data-scroll], a[href^='#']:not([href='#']):not([data-bs-toggle])", function (event) {
		var target = $($(this).attr("data-scroll") || $(this).attr("href")).first();
		if (target.length) {
			event.preventDefault();
			$(".tcoffcanvas").removeClass("opened");
			$(".body-overlay").removeClass("apply");
			$("html, body").stop().animate({
				scrollTop: target.offset().top - 80
			}, 600);
		}
	});

	////////////////////////////////////////////////////
	// 08. Back To Top Js
	var backToTopWrap = $(".back-to-top-wrapper");
	windowOn.on("scroll", function () {
		backToTopWrap.toggleClass("back-to-top-btn-show", windowOn.scrollTop() > 300);
	});
	$(".tc-back-to-top").on("click", function (e) {
		e.preventDefault();
		$("html, body").animate({ scrollTop: 0 }, 300);
	});

	////////////////////////////////////////////////////
	// 09. Swiper Js
	// partner logos
	new Swiper(".tc-brand-active", {
		speed: 1000,
		loop: true,
		autoplay: true,
		spaceBetween: 30,
		slidesPerView: 2,
		breakpoints: {
			576: { slidesPerView: 3 },
			992: { slidesPerView: 4 },
			1200: { slidesPerView: 5 },
		},
	});

	// customer reviews (home 01)
	new Swiper(".tc-review-active", {
		speed: 900,
		loop: true,
		slidesPerView: 1,
		spaceBetween: 30,
		autoplay: {
			delay: 6000,
			disableOnInteraction: false,
		},
		navigation: {
			nextEl: ".tc-review-next",
			prevEl: ".tc-review-prev",
		},
		breakpoints: {
			768: { slidesPerView: 2 },
		},
	});

	// hero slider (home 01)
	new Swiper(".tc-slider-3-active", {
		speed: 1800,
		loop: true,
		slidesPerView: 1,
		autoplay: {
			delay: 7000,
			disableOnInteraction: false,
		},
		effect: "fade",
		fadeEffect: {
			crossFade: true,
		},
		navigation: {
			nextEl: ".slider-prev",
			prevEl: ".slider-next",
		},
		pagination: {
			el: ".tc-slider-dots",
			clickable: true,
		},
	});

	////////////////////////////////////////////////////
	// 10. Masonry & Filter Js
	$(".tc-gallery-filter").each(function () {
		var gridEl = this;
		var $menu = $(gridEl).prevAll(".tc-gallery-filter-nav").first();

		$(gridEl).imagesLoaded(function () {
			var shuffle = new Shuffle(gridEl, {
				itemSelector: ".tc-gallery-filter-item",
				speed: 500,
			});

			$menu.on("click", "button", function (event) {
				event.preventDefault();
				$(this).addClass("active").siblings(".active").removeClass("active");
				var filter = $(this).attr("data-filter");
				shuffle.filter(filter === "*" ? Shuffle.ALL_ITEMS : function (el) {
					return el.matches(filter);
				});
			});
		});
	});

	////////////////////////////////////////////////////
	// 11. Video & Gallery Popup Js
	$(".popup-video").magnificPopup({
		type: "iframe",
		iframe: {
			patterns: {
				youtube: {
					index: "youtube.com/",
					id: "v=",
					src: "https://www.youtube.com/embed/%id%?autoplay=1&rel=0",
				},
			},
		},
	});

	// offcanvas gallery
	$(".tcoffcanvas__gallery-grid").magnificPopup({
		delegate: "a",
		type: "image",
		mainClass: "tc-gallery-popup",
		gallery: { enabled: true },
	});

	// gallery page
	$(".tc-photo-grid").magnificPopup({
		delegate: ".tc-gallery-filter-item:not(.shuffle-item--hidden) .tc-photo-item",
		type: "image",
		gallery: { enabled: true },
		image: { titleSrc: "title" },
	});

	////////////////////////////////////////////////////
	// 12. Wow Js
	new WOW().init();

	////////////////////////////////////////////////////
	// 13. Shop: Cart Quantity & Price Filter Js
	$(".tc-cart-minus").on("click", function () {
		var $input = $(this).parent().find("input");
		$input.val(Math.max(1, parseInt($input.val(), 10) - 1)).trigger("change");
		return false;
	});
	$(".tc-cart-plus").on("click", function () {
		var $input = $(this).parent().find("input");
		$input.val(parseInt($input.val(), 10) + 1).trigger("change");
		return false;
	});

	if ($(".tc-slider-range").length) {
		$(".tc-slider-range").slider({
			range: true,
			min: 0,
			max: 500,
			values: [75, 300],
			slide: function (event, ui) {
				$(".tc-amount").val("$" + ui.values[0] + " - $" + ui.values[1]);
			},
		});
		$(".tc-amount").val("$" + $(".tc-slider-range").slider("values", 0) +
			" - $" + $(".tc-slider-range").slider("values", 1));
	}

	////////////////////////////////////////////////////
	// 14. Counter Js
	new PureCounter();

	////////////////////////////////////////////////////
	// 15. Header Height Js
	if ($(".tc-header-height").length) {
		var headerHeight = $(".tc-header-height").first().outerHeight();
		$(".tc-header-height").css("height", headerHeight + "px");
	}

	////////////////////////////////////////////////////
	// 16. Mobile Menu Js
	if ($(".tc-main-menu-content").length && $(".tc-main-menu-mobile").length) {
		$(".tc-main-menu-mobile").html($(".tc-main-menu-content").first().prop("outerHTML"));

		$(".tc-main-menu-mobile .has-dropdown > a").each(function () {
			var arrowBtn = $('<button class="dropdown-toggle-btn"><i class="fa-solid fa-angle-right"></i></button>');
			$(this).append(arrowBtn);
			arrowBtn.on("click", function (e) {
				e.preventDefault();
				var self = $(this);
				self.toggleClass("dropdown-opened");
				self.parent().toggleClass("expanded");
				self.parent().parent().addClass("dropdown-opened").siblings().removeClass("dropdown-opened");
				self.parent().parent().children(".tc-submenu").slideToggle();
			});
		});
	}

	////////////////////////////////////////////////////
	// 17. One Page Menu Js
	$(".tc-onepage-menu li a").on("click", function () {
		$(".tc-onepage-menu li a.active").removeClass("active");
		$(this).addClass("active");
	});

	////////////////////////////////////////////////////
	// 18. Instant Estimate Js
	document.querySelectorAll('[data-estimate]').forEach(function (box) {
		var price = box.querySelector('[data-estimate-price]');
		var job = box.querySelector('[data-estimate-job]');
		var note = box.querySelector('[data-estimate-note]');
		var result = box.querySelector('.tc-estimate-result');
		function update() {
			var p = box.querySelector('input[name$="-problem"]:checked');
			var w = box.querySelector('input[name$="-when"]:checked');
			if (!p || !w) { return; }
			var extra = parseInt(w.dataset.extra, 10) || 0;
			var min = parseInt(p.dataset.min, 10) + extra;
			var max = parseInt(p.dataset.max, 10) + extra;
			price.textContent = '$' + min + ' \u2013 $' + max;
			job.textContent = p.dataset.label;
			note.textContent = extra ? 'Includes a $' + extra + ' same-day call-out' : 'No call-out fee on weekday visits';
			result.classList.remove('is-updated');
			void result.offsetWidth;
			result.classList.add('is-updated');
		}
		$(box).on('change', update);
		$(box.querySelector('form')).on('submit', function (e) {
			e.preventDefault();
			var btn = this.querySelector('button span');
			btn.textContent = 'Request sent, we will call you';
		});
		update();
	});


	////////////////////////////////////////////////////
	// 19. Shop: Grid / List View Js
	document.querySelectorAll('[data-store-view]').forEach(function (bar) {
		var grid = document.querySelector('[data-store-grid]');
		if (!grid) return;
		var btns = bar.querySelectorAll('[data-view]');
		btns.forEach(function (b) {
			$(b).on('click', function () {
				var list = b.getAttribute('data-view') === 'list';
				grid.classList.toggle('is-list', list);
				btns.forEach(function (o) { o.classList.toggle('active', o === b); });
			});
		});
	});

	////////////////////////////////////////////////////
	// 20. Offer Code Copy Js
	document.querySelectorAll('[data-copy]').forEach(function (btn) {
		$(btn).on('click', function () {
			var label = btn.querySelector('em');
			var done = function () {
				btn.classList.add('is-copied');
				label.textContent = 'Copied';
				setTimeout(function () { btn.classList.remove('is-copied'); label.textContent = 'Copy'; }, 1800);
			};
			if (navigator.clipboard) {
				navigator.clipboard.writeText(btn.dataset.copy).then(done, done);
			} else {
				done();
			}
		});
	});

	////////////////////////////////////////////////////
	// 21. Service Area ZIP Checker Js
	// demo zip range
	document.querySelectorAll('[data-cover]').forEach(function (form) {
		var out = form.parentNode.querySelector('[data-cover-result]');
		$(form).on('submit', function (e) {
			e.preventDefault();
			var zip = form.querySelector('input').value.trim();
			out.classList.remove('is-yes', 'is-no');
			if (!/^\d{5}$/.test(zip)) {
				out.textContent = 'Enter a 5-digit ZIP code.';
				out.classList.add('is-no');
				return;
			}
			var n = parseInt(zip, 10);
			if (n >= 43001 && n <= 43299) {
				var mins = 15 + (n % 17);
				out.textContent = 'Good news, we cover ' + zip + '. Typical arrival: ' + mins + ' minutes.';
				out.classList.add('is-yes');
			} else {
				out.textContent = 'We are not in ' + zip + ' yet. Call us and we will try to help or refer you.';
				out.classList.add('is-no');
			}
		});
	});


	////////////////////////////////////////////////////
	// 22. Home Variant Widgets Js (index-2/3/4)
	// service list preview
	document.querySelectorAll('[data-svclist-wrap]').forEach(function (wrap) {
		var rows = wrap.querySelectorAll('[data-svclist]');
		var imgs = wrap.querySelectorAll('.tc-svclist-preview img');
		rows.forEach(function (row) {
			var show = function () {
				var i = +row.getAttribute('data-svclist');
				rows.forEach(function (r) { r.classList.toggle('is-active', r === row); });
				imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === i); });
			};
			$(row).on('mouseenter', show);
			$(row).on('focus', show);
		});
	});
	// review spotlight
	document.querySelectorAll('[data-spot-wrap]').forEach(function (wrap) {
		var btns = wrap.querySelectorAll('[data-spot]');
		var quotes = wrap.querySelectorAll('.tc-spot-quote');
		var cur = 0, timer;
		var go = function (i) {
			cur = i;
			btns.forEach(function (b, k) { b.classList.toggle('is-active', k === i); });
			quotes.forEach(function (q, k) { q.hidden = k !== i; q.classList.toggle('is-active', k === i); });
		};
		var auto = function () { clearInterval(timer); timer = setInterval(function () { go((cur + 1) % btns.length); }, 7000); };
		btns.forEach(function (b, k) { $(b).on('click', function () { go(k); auto(); }); });
		if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) auto();
	});
	// project gallery filter
	document.querySelectorAll('[data-gallery-filter]').forEach(function (bar) {
		var items = bar.parentNode.querySelectorAll('[data-gallery] > [data-cat]');
		bar.querySelectorAll('button').forEach(function (btn) {
			$(btn).on('click', function () {
				var f = btn.getAttribute('data-filter');
				bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
				items.forEach(function (it) {
					var on = f === 'all' || it.getAttribute('data-cat') === f;
					it.classList.toggle('is-hidden', !on);
					it.classList.remove('is-in');
					if (on) { void it.offsetWidth; it.classList.add('is-in'); }
				});
			});
		});
	});
	// expanding project panels
	document.querySelectorAll('[data-panels]').forEach(function (wrap) {
		var items = wrap.querySelectorAll('[data-panel]');
		items.forEach(function (it) {
			var open = function () { items.forEach(function (o) { o.classList.toggle('is-active', o === it); }); };
			$(it).on('mouseenter', open);
			$(it).on('focus', open);
		});
	});
	// service carousel
	if (document.querySelector('.tc-svcslide-active')) {
		new Swiper('.tc-svcslide-active', {
			speed: 800,
			loop: true,
			spaceBetween: 24,
			slidesPerView: 1.15,
			navigation: { nextEl: '.tc-svcslide-next', prevEl: '.tc-svcslide-prev' },
			breakpoints: { 576: { slidesPerView: 1.6 }, 768: { slidesPerView: 2.2 }, 1200: { slidesPerView: 3.2 } },
		});
	}


	// plan rows: monthly / yearly switch
	document.querySelectorAll('[data-plans]').forEach(function (wrap) {
		var btns = wrap.querySelectorAll('[data-period]');
		btns.forEach(function (b) {
			$(b).on('click', function () {
				wrap.classList.toggle('is-yearly', b.getAttribute('data-period') === 'y');
				btns.forEach(function (o) { o.classList.toggle('is-active', o === b); });
			});
		});
	});


	// marquee
	document.querySelectorAll('.tc-marquee').forEach(function (box) {
		var track = box.querySelector('.tc-marquee-track');
		var group = box.querySelector('.tc-marquee-group');
		if (!track || !group) return;
		box.classList.add('is-draggable');
		var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var speed = 0.6 * (box.getAttribute('data-direction') === 'right' ? -1 : 1);
		var x = 0, v = 0, width = 0;
		var dragging = false, hover = false, startX = 0, startOffset = 0, lastX = 0, lastT = 0;
		var measure = function () { width = group.offsetWidth; };
		var wrap = function () { if (width) { x = x % width; if (x > 0) x -= width; } };
		measure();
		windowOn.on('resize', measure);
		var tick = function () {
			if (!dragging) {
				if (Math.abs(v) > Math.abs(speed)) { x += v; v *= 0.93; }         // glide after release, until it slows to idle speed
				else { v = 0; if (!hover && !reduce) x -= speed; }
			}
			wrap();
			track.style.transform = 'translate3d(' + x + 'px,0,0)';
			requestAnimationFrame(tick);
		};
		requestAnimationFrame(tick);
		$(box).on('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
		$(box).on('pointerleave', function (e) { if (e.pointerType === 'mouse') hover = false; });
		$(box).on('pointerdown', function (e) {
			dragging = true; v = 0;
			startX = lastX = e.clientX; startOffset = x; lastT = performance.now();
			box.classList.add('is-dragging');
			try { box.setPointerCapture(e.pointerId); } catch (err) {}
		});
		$(box).on('pointermove', function (e) {
			if (!dragging) return;
			var now = performance.now();
			x = startOffset + (e.clientX - startX);
			v = (e.clientX - lastX) / Math.max(1, now - lastT) * 16;   // px per frame
			lastX = e.clientX; lastT = now;
		});
		var end = function () {
			if (!dragging) return;
			dragging = false;
			box.classList.remove('is-dragging');
			if (performance.now() - lastT > 80) v = 0;                  // held still before letting go
		};
		$(box).on('pointerup', end);
		$(box).on('pointercancel', end);
	});


	////////////////////////////////////////////////////
	// 23. Commercial Demo Widgets Js (index-5)
	// tab switcher
	var tcTabs = function (wrapSel, btnAttr, panelSel) {
		document.querySelectorAll(wrapSel).forEach(function (wrap) {
			var btns = wrap.querySelectorAll('[' + btnAttr + ']');
			var panels = wrap.querySelectorAll(panelSel);
			btns.forEach(function (b, k) {
				$(b).on('click', function () {
					btns.forEach(function (o, j) { o.classList.toggle('is-active', j === k); });
					panels.forEach(function (p, j) { p.hidden = j !== k; p.classList.toggle('is-active', j === k); });
				});
			});
		});
	};
	tcTabs('[data-sectors]', 'data-sector', '.tc-sectors-pane');
	tcTabs('[data-bizvoice-wrap]', 'data-bizvoice', '.tc-bizvoice-quote');

	// maintenance contract calculator
	document.querySelectorAll('[data-calc]').forEach(function (box) {
		var range = box.querySelector('[data-calc-sites]');
		var out = box.querySelector('[data-calc-sites-out]');
		var total = box.querySelector('[data-calc-total]');
		var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
		var update = function () {
			var sites = +range.value;
			var rate = +box.querySelector('input[name="calc-freq"]:checked').value;
			var base = sites * rate;
			var addons = 0;
			box.querySelectorAll('[data-addon]:checked').forEach(function (a) {
				addons += +a.getAttribute('data-price') * (a.getAttribute('data-per') === '1' ? sites : 1);
			});
			var pct = sites >= 30 ? 25 : sites >= 15 ? 18 : sites >= 5 ? 10 : 0;
			var disc = Math.round(base * pct / 100);
			out.textContent = sites;
			range.style.setProperty('--fill', ((sites - 1) / 49 * 100) + '%');
			box.querySelector('[data-calc-base]').textContent = money(base);
			box.querySelector('[data-calc-addons]').textContent = money(addons);
			box.querySelector('[data-calc-disc-label]').textContent = pct ? 'Volume discount (' + pct + '%)' : 'Volume discount (from 5 properties)';
			box.querySelector('[data-calc-disc]').textContent = pct ? '-' + money(disc) : '$0';
			total.textContent = Math.round(base + addons - disc).toLocaleString('en-US');
			var wrapTotal = total.parentNode;
			wrapTotal.classList.remove('is-updated'); void wrapTotal.offsetWidth; wrapTotal.classList.add('is-updated');
		};
		$(box).on('input', update);
		$(box).on('change', update);
		update();
	});

	// site survey form
	document.querySelectorAll('[data-survey]').forEach(function (form) {
		$(form).on('submit', function (e) {
			e.preventDefault();
			var btn = form.querySelector('button[type="submit"] span');
			if (btn) btn.textContent = 'Thanks, we will email you within 1 working day';
		});
	});

})(jQuery);