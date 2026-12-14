<?php
/**
 * Front Page Template (Home)
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-hero">
	<div class="oc-hero__grid-bg" aria-hidden="true"></div>
	<div class="oc-container">
		<div class="oc-hero__layout">
			<div>
				<p class="oc-eyebrow animate-fade-in delay-100">Overcomer Logistics Ltd · 71-75 Shelton Street, London, WC2H 9JQ</p>
				<h1 class="oc-h1">
					<span class="animate-word-pop delay-200">Spotless.</span><br />
					<span class="oc-hero__word animate-word-pop delay-300">
						Pristine
						<svg class="oc-hero__squiggle" viewBox="0 0 220 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
							<path d="M2 8.5C58 2 142 2 218 8.5" stroke="#0d9488" stroke-width="3.5" stroke-linecap="round" />
						</svg>
					</span><br />
					<span class="animate-word-pop delay-400">Every</span>
					<span class="animate-word-pop delay-500">Time.</span>
				</h1>
				<p class="oc-lead animate-text-reveal delay-500" style="margin-top: 20px; max-width: 580px;">
					Professional domestic, end-of-tenancy, builder sparkle and commercial cleaning services across London — reliable, eco-friendly and built around your schedule.
				</p>

				<div class="oc-hero__actions animate-scale-in delay-700">
					<a class="oc-btn oc-btn--primary" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get A Quote &rarr;</a>
					<a class="oc-btn oc-btn--outline" href="<?php echo esc_url( home_url( '/services/' ) ); ?>">View Our Services</a>
				</div>

				<div class="oc-hero__metrics animate-fade-up delay-800">
					<div><strong>100%</strong> Eco-Friendly Supplies</div>
					<div><strong>5-Star</strong> Client Satisfaction</div>
					<div><strong>Mon–Sun</strong> Flexible London Slots</div>
				</div>
			</div>

			<div class="animate-photo-reveal delay-600">
				<div class="oc-hero__visual">
					<img
						src="<?php echo overcomer_img_url( 'ref_hero_cleaner_1797269111650.jpg' ); ?>"
						alt="A vetted Overcomer Logistics Ltd cleaner in teal uniform and yellow gloves, ready for the day's work"
						loading="eager"
					/>
					<div class="oc-hero__caption animate-scale-in delay-1000">
						<div>
							<strong style="display:block;font-size:13px;">Vetted London Crew</strong>
							<span style="color:var(--ink-muted);">Insured · Background-Checked · Eco Supplies</span>
						</div>
						<span class="oc-mono" style="color:var(--teal);font-weight:600;">WC2H 9JQ</span>
					</div>
				</div>
			</div>
		</div>

		<div class="oc-callback animate-slide-up delay-800">
			<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;">
				<strong style="font-family:var(--font-display);font-size:16px;">Request a free callback</strong>
				<span class="oc-mono" style="font-size:12px;color:var(--ink-muted);">Direct: +44 7735 379338</span>
			</div>
			<form class="oc-callback__form" data-oc-ajax-form>
				<div class="oc-field">
					<label for="cb-name">Your Name</label>
					<input id="cb-name" name="name" type="text" class="oc-input" placeholder="e.g. Sarah Johnson" required />
				</div>
				<div class="oc-field">
					<label for="cb-phone">Phone / WhatsApp</label>
					<input id="cb-phone" name="phone" type="tel" class="oc-input" placeholder="+44 7..." required />
				</div>
				<div class="oc-field">
					<label for="cb-service">Service Needed</label>
					<select id="cb-service" name="service" class="oc-select">
						<option value="Domestic Cleaning">Domestic Cleaning</option>
						<option value="End of Tenancy Cleaning">End of Tenancy Cleaning</option>
						<option value="Builder / Sparkle Cleaning">Builder / Sparkle Cleaning</option>
						<option value="Commercial & Office Cleaning">Commercial &amp; Office Cleaning</option>
					</select>
				</div>
				<div class="oc-field">
					<label for="cb-postcode">London Postcode</label>
					<input id="cb-postcode" name="postcode" type="text" class="oc-input" placeholder="e.g. WC2H 9JQ" />
				</div>
				<button type="submit" class="oc-btn oc-btn--dark">Request Callback</button>
				<div class="oc-form-feedback" role="status" aria-live="polite" style="grid-column: 1 / -1;"></div>
			</form>
		</div>
	</div>
</section>

<section class="oc-section oc-section--alt">
	<div class="oc-container">
		<p class="oc-eyebrow">Why Overcomer</p>
		<h2 class="oc-h2">Clean Spaces. Peace Of Mind.</h2>
		<p class="oc-lead" style="margin-top:12px;max-width:640px;">
			Four commitments behind every residential, tenancy, renovation, and commercial visit across Greater London.
		</p>

		<div class="oc-grid-4" style="margin-top:32px;">
			<article class="oc-card oc-reveal">
				<span class="oc-mono" style="color:var(--teal);font-size:12px;">01.</span>
				<h3 class="oc-h3" style="margin-top:10px;">Professional Cleaning Solutions</h3>
				<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Our skilled cleaning team provides domestic, commercial and specialised cleaning services to ensure every corner of your property receives the care it deserves.</p>
			</article>
			<article class="oc-card oc-reveal">
				<span class="oc-mono" style="color:var(--teal);font-size:12px;">02.</span>
				<h3 class="oc-h3" style="margin-top:10px;">Eco-Friendly Practices</h3>
				<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">We use safe and responsible cleaning approaches designed to protect your health, your property and the environment.</p>
			</article>
			<article class="oc-card oc-reveal">
				<span class="oc-mono" style="color:var(--teal);font-size:12px;">03.</span>
				<h3 class="oc-h3" style="margin-top:10px;">Tailored Cleaning Services</h3>
				<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Every property is different. We provide flexible cleaning solutions designed around your specific needs.</p>
			</article>
			<article class="oc-card oc-reveal">
				<span class="oc-mono" style="color:var(--teal);font-size:12px;">04.</span>
				<h3 class="oc-h3" style="margin-top:10px;">Satisfaction Guarantee</h3>
				<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Your satisfaction is our guarantee. We are committed to delivering excellent service and outstanding cleaning results.</p>
			</article>
		</div>
	</div>
</section>

<section class="oc-section">
	<div class="oc-container">
		<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;">
			<div>
				<p class="oc-eyebrow">What We Clean</p>
				<h2 class="oc-h2">Four Specialist Divisions</h2>
			</div>
			<a class="oc-btn oc-btn--outline" href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Explore Full Service Details &rarr;</a>
		</div>

		<!-- Creative Mobile Snap-Swipe Deck -->
		<div class="oc-mobile-deck-wrap" data-swipe-deck>
			<div class="oc-swipe-meta">
				<span class="oc-mono" style="font-size:12px;color:var(--ink-muted);">Swipe services &rarr;</span>
				<span class="oc-mono" data-swipe-counter style="font-size:12px;color:var(--teal);font-weight:600;">01 / 04</span>
			</div>
			<div class="oc-swipe-deck">
				<article class="oc-swipe-card">
					<div class="oc-swipe-card__img">
						<img src="<?php echo overcomer_img_url( 'ref_service_domestic_1797269112595.jpg' ); ?>" alt="Domestic Cleaning by Overcomer Logistics" loading="lazy" />
					</div>
					<div class="oc-swipe-card__body">
						<div>
							<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
								<span style="color:var(--teal);">01</span>
								<span>from £16/hr</span>
							</div>
							<h3 class="oc-h3" style="margin-top:6px;">Domestic Cleaning</h3>
							<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Regular weekly or fortnightly cleaning, or a one-off deep clean of your home. Same cleaner each visit, vetted and insured.</p>
						</div>
						<a class="oc-btn oc-btn--outline" style="margin-top:14px;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Quote Domestic Clean</a>
					</div>
				</article>

				<article class="oc-swipe-card">
					<div class="oc-swipe-card__img">
						<img src="<?php echo overcomer_img_url( 'ref_service_tenancy_1797269112602.jpg' ); ?>" alt="End of Tenancy Cleaning by Overcomer Logistics" loading="lazy" />
					</div>
					<div class="oc-swipe-card__body">
						<div>
							<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
								<span style="color:var(--teal);">02</span>
								<span>from £140</span>
							</div>
							<h3 class="oc-h3" style="margin-top:6px;">End of Tenancy Cleaning</h3>
							<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">A fixed price by property size — no hourly surprises. Tailored to what your inventory check or landlord actually requires.</p>
						</div>
						<a class="oc-btn oc-btn--outline" style="margin-top:14px;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Quote Tenancy Clean</a>
					</div>
				</article>

				<article class="oc-swipe-card">
					<div class="oc-swipe-card__img">
						<img src="<?php echo overcomer_img_url( 'ref_service_builder_1797269113030.jpg' ); ?>" alt="Builder / Sparkle Cleaning by Overcomer Logistics" loading="lazy" />
					</div>
					<div class="oc-swipe-card__body">
						<div>
							<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
								<span style="color:var(--teal);">03</span>
								<span>from £200/day</span>
							</div>
							<h3 class="oc-h3" style="margin-top:6px;">Builder / Sparkle Cleaning</h3>
							<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">The finishing clean after construction, renovation or decoration — dust, residue, labels and paint splatter removed properly.</p>
						</div>
						<a class="oc-btn oc-btn--outline" style="margin-top:14px;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Quote Sparkle Clean</a>
					</div>
				</article>

				<article class="oc-swipe-card">
					<div class="oc-swipe-card__img">
						<img src="<?php echo overcomer_img_url( 'ref_service_office_1797269113260.jpg' ); ?>" alt="Commercial & Office Cleaning by Overcomer Logistics" loading="lazy" />
					</div>
					<div class="oc-swipe-card__body">
						<div>
							<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
								<span style="color:var(--teal);">04</span>
								<span>from £18/hr</span>
							</div>
							<h3 class="oc-h3" style="margin-top:6px;">Commercial &amp; Office Cleaning</h3>
							<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Offices, retail units, workplaces and industrial spaces on a schedule that fits your operating hours.</p>
						</div>
						<a class="oc-btn oc-btn--outline" style="margin-top:14px;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Quote Office Clean</a>
					</div>
				</article>
			</div>
			<div class="oc-dots" aria-hidden="true">
				<button type="button" class="oc-dot is-active"></button>
				<button type="button" class="oc-dot"></button>
				<button type="button" class="oc-dot"></button>
				<button type="button" class="oc-dot"></button>
			</div>
		</div>

		<!-- Desktop Asymmetric Bento Grid -->
		<div class="oc-bento-desktop" style="margin-top:32px;">
			<article class="oc-bento-card oc-bento-card--wide oc-reveal">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_domestic_1797269112595.jpg' ); ?>" alt="Domestic Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
						<span style="color:var(--teal);">01 · Homes &amp; Flats</span>
						<span>from £16/hr</span>
					</div>
					<h3 class="oc-h3" style="margin-top:8px;">Domestic Cleaning</h3>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Regular weekly or fortnightly cleaning, or a one-off deep clean of your home. Same cleaner each visit, vetted and insured.</p>
					<ul class="oc-checklist" style="margin-top:14px;">
						<li>Weekly, fortnightly or one-off</li>
						<li>Same cleaner every visit</li>
						<li>All materials supplied</li>
					</ul>
				</div>
			</article>

			<article class="oc-bento-card oc-bento-card--narrow oc-reveal">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_tenancy_1797269112602.jpg' ); ?>" alt="End of Tenancy Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
						<span style="color:var(--teal);">02 · Landlords &amp; Agents</span>
						<span>from £140</span>
					</div>
					<h3 class="oc-h3" style="margin-top:8px;">End of Tenancy Cleaning</h3>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">A fixed price by property size — no hourly surprises. Tailored to what your inventory check or landlord actually requires.</p>
					<ul class="oc-checklist" style="margin-top:14px;">
						<li>Studio flat £140</li>
						<li>4-bedroom flat £450</li>
						<li>Inventory-check ready</li>
					</ul>
				</div>
			</article>

			<article class="oc-bento-card oc-bento-card--equal oc-reveal">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_builder_1797269113030.jpg' ); ?>" alt="Builder / Sparkle Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
						<span style="color:var(--teal);">03 · Post-Renovation</span>
						<span>from £200/day</span>
					</div>
					<h3 class="oc-h3" style="margin-top:8px;">Builder / Sparkle Cleaning</h3>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">The finishing clean after construction, renovation or decoration — dust, residue, labels and paint splatter removed properly.</p>
				</div>
			</article>

			<article class="oc-bento-card oc-bento-card--equal oc-reveal">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_office_1797269113260.jpg' ); ?>" alt="Commercial & Office Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<div style="display:flex;justify-content:space-between;font-size:12px;" class="oc-mono">
						<span style="color:var(--teal);">04 · Workplaces</span>
						<span>from £18/hr</span>
					</div>
					<h3 class="oc-h3" style="margin-top:8px;">Commercial &amp; Office Cleaning</h3>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Offices, retail units, workplaces and industrial spaces on a schedule that fits your operating hours.</p>
				</div>
			</article>
		</div>
	</div>
</section>

<section class="oc-section oc-section--dark">
	<div class="oc-container">
		<p class="oc-eyebrow" style="color:var(--teal-light);">Our Standards &amp; Guarantee</p>
		<h2 class="oc-h2" style="color:#fff;">Six reasons clients keep our number</h2>

		<div class="oc-grid-3" style="margin-top:28px;">
			<div class="oc-card" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.12);">
				<span class="oc-mono" style="color:var(--teal-light);font-size:12px;">01.</span>
				<h3 class="oc-h3" style="color:#fff;margin-top:8px;">Professional Team</h3>
				<p style="margin-top:6px;font-size:14px;color:#a1a1aa;">Our experienced cleaners are committed to delivering reliable and consistent results.</p>
			</div>
			<div class="oc-card" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.12);">
				<span class="oc-mono" style="color:var(--teal-light);font-size:12px;">02.</span>
				<h3 class="oc-h3" style="color:#fff;margin-top:8px;">Attention To Detail</h3>
				<p style="margin-top:6px;font-size:14px;color:#a1a1aa;">We focus on every area of your property to ensure nothing is overlooked.</p>
			</div>
			<div class="oc-card" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.12);">
				<span class="oc-mono" style="color:var(--teal-light);font-size:12px;">03.</span>
				<h3 class="oc-h3" style="color:#fff;margin-top:8px;">Flexible Scheduling</h3>
				<p style="margin-top:6px;font-size:14px;color:#a1a1aa;">We provide cleaning services designed around your schedule and requirements.</p>
			</div>
			<div class="oc-card" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.12);">
				<span class="oc-mono" style="color:var(--teal-light);font-size:12px;">04.</span>
				<h3 class="oc-h3" style="color:#fff;margin-top:8px;">Affordable Pricing</h3>
				<p style="margin-top:6px;font-size:14px;color:#a1a1aa;">Quality cleaning solutions at competitive prices.</p>
			</div>
			<div class="oc-card" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.12);">
				<span class="oc-mono" style="color:var(--teal-light);font-size:12px;">05.</span>
				<h3 class="oc-h3" style="color:#fff;margin-top:8px;">Reliable Service</h3>
				<p style="margin-top:6px;font-size:14px;color:#a1a1aa;">You can depend on us for professional cleaning you can trust.</p>
			</div>
			<div class="oc-card" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.12);">
				<span class="oc-mono" style="color:var(--teal-light);font-size:12px;">06.</span>
				<h3 class="oc-h3" style="color:#fff;margin-top:8px;">Quality Guaranteed</h3>
				<p style="margin-top:6px;font-size:14px;color:#a1a1aa;">Your satisfaction is our priority.</p>
			</div>
		</div>
	</div>
</section>

<section class="oc-section oc-section--alt">
	<div class="oc-container" data-room-tabs>
		<p class="oc-eyebrow">What Our Clean Covers</p>
		<h2 class="oc-h2">Room-by-room cleaning standard</h2>
		<p class="oc-lead" style="margin-top:10px;max-width:600px;">Switch between areas to inspect the checklist followed on every visit.</p>

		<div class="oc-tabs-list" style="margin-top:22px;">
			<button type="button" class="oc-tab-btn is-active" data-room-tab="kitchen">Kitchen &amp; Appliances</button>
			<button type="button" class="oc-tab-btn" data-room-tab="bathroom">Bathrooms &amp; En-Suites</button>
			<button type="button" class="oc-tab-btn" data-room-tab="living">Living Areas &amp; Bedrooms</button>
			<button type="button" class="oc-tab-btn" data-room-tab="workspace">Commercial Workspaces</button>
		</div>

		<div class="oc-card" style="margin-top:20px;">
			<div data-room-panel="kitchen">
				<h3 class="oc-h3">Food-safe degreasing &amp; stainless finishing</h3>
				<ul class="oc-checklist">
					<li>Worktops, splashbacks, and stone islands neutral-pH sanitised</li>
					<li>Hob burners, extractor filters, and oven cavity degreased</li>
					<li>Sink basin, tapware, and limescale rings descaled</li>
					<li>Cupboard fronts, interiors (handover), and appliance seals wiped</li>
					<li>Hard floors vacuumed and damp-mopped with low-residue polish</li>
				</ul>
			</div>
			<div data-room-panel="bathroom" hidden>
				<h3 class="oc-h3">Descaled glass, ceramic &amp; chrome</h3>
				<ul class="oc-checklist">
					<li>Shower screens and mirrors polished streak-free</li>
					<li>Tiles, grout lines, and silicone trims scrubbed with non-acidic agents</li>
					<li>Toilets, cisterns, and vanity units disinfected</li>
					<li>Chrome and brushed-brass fixtures buffed dry</li>
					<li>Extractor vents dusted and heated towel rails wiped clean</li>
				</ul>
			</div>
			<div data-room-panel="living" hidden>
				<h3 class="oc-h3">Dust-free joinery, glazing &amp; soft floors</h3>
				<ul class="oc-checklist">
					<li>Skirting boards, window sills, and door architraves detailed</li>
					<li>Wardrobe interiors, shelving, and drawer runners wiped (handover)</li>
					<li>Light switches, sockets, and radiator panels dusted</li>
					<li>Carpets edge-vacuumed and hardwood floors microfibre-treated</li>
					<li>Internal window panes and frames cleaned without harsh ammonia</li>
				</ul>
			</div>
			<div data-room-panel="workspace" hidden>
				<h3 class="oc-h3">Low-disruption hygiene for London teams</h3>
				<ul class="oc-checklist">
					<li>Workstations, monitor bases, and meeting tables sanitised</li>
					<li>Full-height glass partitions buffed free of fingerprints</li>
					<li>Breakout kitchens, coffee stations, and shared fridges maintained</li>
					<li>Washroom consumables replenished and touchpoints disinfected</li>
					<li>Recycling and general waste segregated to building bin stores</li>
				</ul>
			</div>
		</div>
	</div>
</section>

<section class="oc-section">
	<div class="oc-container">
		<p class="oc-eyebrow">What Our Clients Say</p>
		<h2 class="oc-h2">Trusted across London homes, landlords &amp; offices</h2>

		<div class="oc-grid-3" style="margin-top:28px;">
			<blockquote class="oc-card" style="margin:0;">
				<p style="font-size:15px;">“Booked an end-of-tenancy clean with two days' notice. The deposit came back in full — the place looked better than when we moved in.”</p>
				<footer style="margin-top:16px;font-size:13px;">
					<strong>Tenant, SE9</strong><br />
					<span style="color:var(--teal);" class="oc-mono">5.0 · Deposit returned in full</span>
				</footer>
			</blockquote>
			<blockquote class="oc-card" style="margin:0;">
				<p style="font-size:15px;">“We use Overcomer on every refurb handover. Same crew, same checklist, always finished before the snag list. They've never missed a date.”</p>
				<footer style="margin-top:16px;font-size:13px;">
					<strong>Property developer, South London</strong><br />
					<span style="color:var(--teal);" class="oc-mono">5.0 · Refurbishment handover partner</span>
				</footer>
			</blockquote>
			<blockquote class="oc-card" style="margin:0;">
				<p style="font-size:15px;">“Office cleaned twice a week outside our working hours. Reliable, discreet and the price has never moved without a conversation first.”</p>
				<footer style="margin-top:16px;font-size:13px;">
					<strong>Operations manager</strong><br />
					<span style="color:var(--teal);" class="oc-mono">5.0 · Recurring twice-weekly rota</span>
				</footer>
			</blockquote>
		</div>
	</div>
</section>

<section class="oc-section oc-section--alt">
	<div class="oc-container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;">
		<div>
			<p class="oc-eyebrow">Ready When You Are</p>
			<h2 class="oc-h2">Ready For A Cleaner Space?</h2>
			<p class="oc-lead" style="margin-top:8px;">Tell us what you need and we'll give you a fair, clear price.</p>
		</div>
		<div style="display:flex;flex-wrap:wrap;gap:12px;">
			<a class="oc-btn oc-btn--primary" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get A Quote &rarr;</a>
			<a class="oc-btn oc-btn--outline" href="tel:+447735379338">Call +44 7735 379338</a>
		</div>
	</div>
</section>

<?php
get_footer();
