<?php
/**
 * Pricing & Booking Page Template (slug: pricing)
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-section">
	<div class="oc-container">
		<p class="oc-eyebrow">Simple &amp; Transparent Pricing</p>
		<h1 class="oc-h1" style="max-width:740px;">Clear London Cleaning Rates &amp; Instant Estimate</h1>
		<p class="oc-lead" style="margin-top:14px;max-width:640px;">
			Domestic cleaning from £16–£22/hr, End of Tenancy from £140, Builder / Sparkle from £20–£30/hr (£200 daily rate), and Commercial cleaning tailored to your premises.
		</p>

		<div id="ocPricingCalc" class="oc-calc-grid" style="margin-top:36px;">
			<div style="display:grid;gap:20px;">
				<div class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:11px;">01 · SERVICE TYPE</span>
					<h2 class="oc-h3" style="margin-top:6px;">Choose your cleaning service</h2>
					<div class="oc-tabs-list" style="margin-top:14px;">
						<button type="button" class="oc-tab-btn" data-calc-service="domestic">Domestic Cleaning</button>
						<button type="button" class="oc-tab-btn is-active" data-calc-service="tenancy">End of Tenancy</button>
						<button type="button" class="oc-tab-btn" data-calc-service="builder">Builder / Sparkle</button>
						<button type="button" class="oc-tab-btn" data-calc-service="commercial">Commercial / Office</button>
					</div>
				</div>

				<div class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:11px;">02 · PROPERTY SIZE</span>
					<h2 class="oc-h3" style="margin-top:6px;">Select property size</h2>
					<div class="oc-tabs-list" style="margin-top:14px;">
						<button type="button" class="oc-tab-btn" data-calc-size="studio-1">Studio / 1 Bed</button>
						<button type="button" class="oc-tab-btn is-active" data-calc-size="2-bed">2 Bed Flat / Small Office</button>
						<button type="button" class="oc-tab-btn" data-calc-size="3-bed">3 Bed House / Medium Office</button>
						<button type="button" class="oc-tab-btn" data-calc-size="4-plus">4-Bedroom / Multi-Floor</button>
					</div>
				</div>

				<div class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:11px;">03 · HOURS &amp; FREQUENCY</span>
					<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-top:8px;">
						<div>
							<h2 class="oc-h3">Session hours (for hourly cleans)</h2>
							<p style="font-size:13px;color:var(--ink-muted);margin:4px 0 0;">Weekly (10% off) &amp; Fortnightly (5% off) apply to recurring Domestic/Commercial cleans.</p>
						</div>
						<div style="display:flex;align-items:center;gap:10px;">
							<button type="button" id="ocHoursMinus" class="oc-btn oc-btn--outline" style="min-width:44px;padding:0;">&minus;</button>
							<span id="ocCalcHoursVal" class="oc-mono" style="font-weight:700;min-width:56px;text-align:center;">5 hrs</span>
							<button type="button" id="ocHoursPlus" class="oc-btn oc-btn--outline" style="min-width:44px;padding:0;">+</button>
						</div>
					</div>
					<div class="oc-tabs-list" style="margin-top:14px;">
						<button type="button" class="oc-tab-btn is-active" data-calc-freq="one-off">One-off clean</button>
						<button type="button" class="oc-tab-btn" data-calc-freq="fortnightly">Fortnightly (5% off)</button>
						<button type="button" class="oc-tab-btn" data-calc-freq="weekly">Weekly (10% off)</button>
					</div>
				</div>

				<div class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:11px;">04 · OPTIONAL ADD-ONS</span>
					<h2 class="oc-h3" style="margin-top:6px;">Specialist extras</h2>
					<div class="oc-grid-2" style="margin-top:14px;gap:10px;">
						<button type="button" class="oc-addon-btn" data-calc-addon="oven" data-price="45">
							<span>Deep Oven Interior</span><strong class="oc-mono">+£45</strong>
						</button>
						<button type="button" class="oc-addon-btn" data-calc-addon="fridge" data-price="28">
							<span>Fridge / Freezer Clean</span><strong class="oc-mono">+£28</strong>
						</button>
						<button type="button" class="oc-addon-btn" data-calc-addon="windows" data-price="35">
							<span>Interior Window Detailing</span><strong class="oc-mono">+£35</strong>
						</button>
						<button type="button" class="oc-addon-btn" data-calc-addon="carpet" data-price="65">
							<span>Hot-Water Carpet Extraction</span><strong class="oc-mono">+£65</strong>
						</button>
					</div>
				</div>
			</div>

			<aside class="oc-summary-card">
				<span class="oc-mono" style="color:var(--teal);font-size:11px;">INSTANT ESTIMATE</span>
				<div id="ocCalcTotal" class="oc-mono" style="font-size:44px;font-weight:700;line-height:1.1;margin-top:8px;">£240</div>
				<p id="ocCalcMeta" style="font-size:13px;color:var(--ink-muted);margin-top:6px;">End of Tenancy Cleaning · 2 Bed Flat / Small Office</p>

				<form data-oc-ajax-form style="margin-top:20px;display:grid;gap:12px;">
					<input type="hidden" id="ocCalcSummaryInput" name="message" value="Estimated Quote: £240" />
					<input type="hidden" name="service" value="Quote Booking Request" />
					<div class="oc-field">
						<label for="pr-name">Full Name</label>
						<input id="pr-name" name="name" type="text" class="oc-input" placeholder="Your full name" required />
					</div>
					<div class="oc-field">
						<label for="pr-phone">Phone / WhatsApp</label>
						<input id="pr-phone" name="phone" type="tel" class="oc-input" placeholder="+44 7..." required />
					</div>
					<div class="oc-field">
						<label for="pr-email">Email Address</label>
						<input id="pr-email" name="email" type="email" class="oc-input" placeholder="you@example.com" />
					</div>
					<div class="oc-field">
						<label for="pr-postcode">London Postcode</label>
						<input id="pr-postcode" name="postcode" type="text" class="oc-input" placeholder="e.g. WC2H 9JQ" />
					</div>
					<button type="submit" class="oc-btn oc-btn--primary" style="width:100%;">Confirm Booking Request</button>
					<p style="font-size:12px;color:var(--ink-muted);text-align:center;margin:0;">
						Website prices are guides. Subject to our <a class="oc-accent-link" href="<?php echo esc_url( home_url( '/terms-and-conditions/' ) ); ?>">Terms &amp; Conditions</a> and <a class="oc-accent-link" href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Privacy Policy</a>.
					</p>
					<div class="oc-form-feedback" role="status" aria-live="polite"></div>
				</form>
			</aside>
		</div>
	</div>
</section>

<?php
get_footer();
