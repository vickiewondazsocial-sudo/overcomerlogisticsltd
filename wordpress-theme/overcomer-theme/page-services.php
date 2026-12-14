<?php
/**
 * Services Page Template (slug: services)
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-section">
	<div class="oc-container">
		<p class="oc-eyebrow">Overcomer Logistics Ltd · Services</p>
		<h1 class="oc-h1" style="max-width:780px;">Professional Cleaning Services For Homes, Tenancies, Builders &amp; Offices</h1>
		<p class="oc-lead" style="margin-top:16px;max-width:660px;">
			Every service is tailored to your property, delivered with eco-friendly supplies, and backed by our satisfaction guarantee.
		</p>

		<div class="oc-grid-2" style="margin-top:40px;">
			<article class="oc-bento-card">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_domestic_1797269112595.jpg' ); ?>" alt="Domestic Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">01 · from £16/hr</span>
					<h2 class="oc-h3" style="margin-top:6px;">Domestic Cleaning Excellence</h2>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">A clean home creates comfort, peace and a healthier environment. Our domestic cleaning service handles regular weekly, fortnightly, or one-off deep cleaning with care and attention.</p>
					<ul class="oc-checklist">
						<li>Dusting and wiping surfaces</li>
						<li>Vacuuming and mopping floors</li>
						<li>Kitchen and bathroom cleaning</li>
						<li>Emptying bins &amp; general home cleaning</li>
					</ul>
					<a class="oc-btn oc-btn--primary" style="margin-top:18px;align-self:flex-start;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get Domestic Quote</a>
				</div>
			</article>

			<article class="oc-bento-card">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_tenancy_1797269112602.jpg' ); ?>" alt="End of Tenancy Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">02 · from £140</span>
					<h2 class="oc-h3" style="margin-top:6px;">End of Tenancy Cleaning</h2>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Detailed cleaning designed for tenants, landlords, and letting agents to meet strict property handover and inventory expectations.</p>
					<ul class="oc-checklist">
						<li>Full property deep cleaning</li>
						<li>Kitchen degreasing &amp; oven interior cleaning</li>
						<li>Bathroom sanitisation &amp; descaling</li>
						<li>Appliance cleaning &amp; final handover prep</li>
					</ul>
					<a class="oc-btn oc-btn--primary" style="margin-top:18px;align-self:flex-start;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get Tenancy Quote</a>
				</div>
			</article>

			<article class="oc-bento-card">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_builder_1797269113030.jpg' ); ?>" alt="Builder / Sparkle Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">03 · £20–£30/hr or £200/day</span>
					<h2 class="oc-h3" style="margin-top:6px;">Builder / Sparkle Cleaning</h2>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Post-construction and renovation finishing cleans that clear plaster dust, paint specks, and adhesive residue before snagging walk-throughs.</p>
					<ul class="oc-checklist">
						<li>Fine plaster &amp; masonry dust removal</li>
						<li>Paint splatter, silicone &amp; label removal</li>
						<li>Window sills, frames &amp; internal glass polish</li>
						<li>Joinery, skirtings &amp; final sparkle sign-off</li>
					</ul>
					<a class="oc-btn oc-btn--primary" style="margin-top:18px;align-self:flex-start;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get Sparkle Quote</a>
				</div>
			</article>

			<article class="oc-bento-card">
				<div class="oc-bento-card__media">
					<img src="<?php echo overcomer_img_url( 'ref_service_office_1797269113260.jpg' ); ?>" alt="Commercial & Office Cleaning by Overcomer Logistics" loading="lazy" />
				</div>
				<div class="oc-bento-card__body">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;">04 · from £18/hr</span>
					<h2 class="oc-h3" style="margin-top:6px;">Commercial &amp; Office Cleaning</h2>
					<p style="margin-top:8px;font-size:14px;color:var(--ink-muted);">Discreet, scheduled cleaning for London offices, retail spaces, and commercial sites outside your working hours.</p>
					<ul class="oc-checklist">
						<li>Desk, workstation &amp; meeting room sanitisation</li>
						<li>Glass partitions &amp; reception upkeep</li>
						<li>Staff kitchens &amp; washroom sanitisation</li>
						<li>Contract or ad hoc scheduling</li>
					</ul>
					<a class="oc-btn oc-btn--primary" style="margin-top:18px;align-self:flex-start;" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get Commercial Quote</a>
				</div>
			</article>
		</div>
	</div>
</section>

<section class="oc-section oc-section--alt">
	<div class="oc-container">
		<p class="oc-eyebrow">Transparent Fixed Ranges</p>
		<h2 class="oc-h2">End Of Tenancy Property Pricing</h2>
		<div class="oc-table-wrap" style="margin-top:24px;">
			<table class="oc-table">
				<thead>
					<tr>
						<th>Property Size</th>
						<th>Guide Price Range</th>
						<th>Included Standard</th>
					</tr>
				</thead>
				<tbody>
					<tr><td>Studio Flat</td><td class="oc-mono">£140 to £180</td><td>Full deep clean, oven, kitchen &amp; bathroom</td></tr>
					<tr><td>1 Bedroom Flat</td><td class="oc-mono">£160 to £220</td><td>Full deep clean, oven, kitchen &amp; bathroom</td></tr>
					<tr><td>2 Bedroom Flat</td><td class="oc-mono">£200 to £300</td><td>Full deep clean, oven, kitchen &amp; bathroom</td></tr>
					<tr><td>3 Bedroom Flat</td><td class="oc-mono">£300 to £350</td><td>Full deep clean, oven, kitchen &amp; bathrooms</td></tr>
					<tr><td>4 Bedroom Flat</td><td class="oc-mono">£350 to £450</td><td>Full deep clean, oven, kitchen &amp; bathrooms</td></tr>
				</tbody>
			</table>
		</div>
	</div>
</section>

<?php
get_footer();
