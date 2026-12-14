<?php
/**
 * About Us Page Template (slug: about-us)
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-section">
	<div class="oc-container">
		<div class="oc-grid-2" style="align-items:center;gap:40px;">
			<div>
				<p class="oc-eyebrow">About Overcomer Logistics Ltd</p>
				<h1 class="oc-h1">Trusted London Cleaning Specialists</h1>
				<p class="oc-lead" style="margin-top:16px;">
					Overcomer Logistics Ltd provides reliable, detailed and eco-friendly cleaning services across London — helping homeowners, tenants, landlords, builders and commercial clients keep their properties spotless.
				</p>
				<p style="margin-top:14px;color:var(--ink-muted);">
					Based at 71-75 Shelton Street, London, England, WC2H 9JQ, our background-checked team arrives uniformed, on schedule, and equipped with safe products tailored to every surface.
				</p>
				<div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;">
					<a class="oc-btn oc-btn--primary" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get A Quote</a>
					<a class="oc-btn oc-btn--outline" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact Us</a>
				</div>
			</div>

			<div style="border-radius:20px;overflow:hidden;border:1px solid var(--border);">
				<img src="<?php echo overcomer_img_url( 'ref_about_team_1797269114562.jpg' ); ?>" alt="Professional Team — Four uniformed Overcomer Logistics cleaners equipped for London homes and offices" loading="eager" />
			</div>
		</div>

		<div style="margin-top:64px;">
			<p class="oc-eyebrow">Our Values</p>
			<h2 class="oc-h2">What Drives Every Visit</h2>
			<div class="oc-grid-4" style="margin-top:24px;">
				<article class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">01.</span>
					<h3 class="oc-h3" style="margin-top:8px;">Quality</h3>
					<p style="margin-top:6px;font-size:14px;color:var(--ink-muted);">We maintain high standards in every cleaning service.</p>
				</article>
				<article class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">02.</span>
					<h3 class="oc-h3" style="margin-top:8px;">Reliability</h3>
					<p style="margin-top:6px;font-size:14px;color:var(--ink-muted);">We deliver dependable services you can count on.</p>
				</article>
				<article class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">03.</span>
					<h3 class="oc-h3" style="margin-top:8px;">Professionalism</h3>
					<p style="margin-top:6px;font-size:14px;color:var(--ink-muted);">We treat every property with respect and care.</p>
				</article>
				<article class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">04.</span>
					<h3 class="oc-h3" style="margin-top:8px;">Customer Satisfaction</h3>
					<p style="margin-top:6px;font-size:14px;color:var(--ink-muted);">Your happiness with our service is our priority.</p>
				</article>
			</div>
		</div>

		<div class="oc-grid-2" style="margin-top:48px;">
			<div class="oc-bento-card">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'about_attention_detail_1797267616461.jpg' ); ?>" alt="Attention To Detail — Gleaming glass, chrome fixtures, and stone surfaces" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<h3 class="oc-h3">Attention To Detail</h3>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">From skirting boards and internal glazing to chrome tapware and stone splashbacks, we check every detail before signing off.</p>
				</div>
			</div>

			<div class="oc-bento-card">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'eco_standards_craft_1797266458973.jpg' ); ?>" alt="Eco-Friendly Cleaning Supplies" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<h3 class="oc-h3">Eco-Friendly Cleaning Supplies</h3>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Safe, biodegradable cleaning solutions designed to protect families, pets, delicate finishes, and the environment.</p>
				</div>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
