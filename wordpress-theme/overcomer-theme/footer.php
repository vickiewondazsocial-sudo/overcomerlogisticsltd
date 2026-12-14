<?php
/**
 * Footer Template + Mobile Thumb-Zone Bottom Dock & Bottom Sheet
 *
 * @package overcomer-theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
</main>

<footer class="oc-footer">
	<div class="oc-container">
		<div class="oc-footer__grid">
			<div class="oc-footer__brand-col">
				<a class="oc-brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">Overcomer Logistics Ltd</a>
				<p class="oc-footer__about">
					Professional cleaning solutions tailored for every need. Reliable, detailed and affordable cleaning for homes, landlords and businesses across London — with a satisfaction guarantee on every job.
				</p>
				<p class="oc-footer__address">71-75 Shelton Street, London, England, WC2H 9JQ</p>
			</div>

			<div>
				<h3 class="oc-footer__heading">Quick Links</h3>
				<ul class="oc-footer__list">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a></li>
					<li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Services</a></li>
					<li><a href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Pricing</a></li>
					<li><a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>">About Us</a></li>
					<li><a href="<?php echo esc_url( home_url( '/faqs/' ) ); ?>">FAQs</a></li>
					<li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact Us</a></li>
				</ul>
			</div>

			<div>
				<h3 class="oc-footer__heading">Services</h3>
				<ul class="oc-footer__list">
					<li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Domestic Cleaning</a></li>
					<li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">End Of Tenancy Cleaning</a></li>
					<li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Builder / Sparkle Cleaning</a></li>
					<li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Commercial Cleaning</a></li>
				</ul>
			</div>

			<div>
				<h3 class="oc-footer__heading">Contact</h3>
				<ul class="oc-footer__list">
					<li><a class="oc-mono" href="tel:+447735379338">+44 7735 379338</a></li>
					<li><a href="mailto:info@overcomerlogisticsltd.com">info@overcomerlogisticsltd.com</a></li>
					<li class="oc-footer__hours">Mon–Fri 7:30am–10pm, Sat 7:30am–6pm, Sun 9am–12pm</li>
					<li><a class="oc-accent-link" href="https://wa.me/447735379338" target="_blank" rel="noopener">WhatsApp — Send a message</a></li>
				</ul>
			</div>
		</div>

		<div class="oc-footer__bottom">
			<p>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Overcomer Logistics Ltd. All rights reserved. Registered in England &amp; Wales (Company No. 15119883).</p>
			<div class="oc-footer__mini-links">
				<a href="<?php echo esc_url( home_url( '/terms-and-conditions/' ) ); ?>">Terms &amp; Conditions</a>
				<a href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Privacy Policy</a>
				<a href="tel:+447735379338">Call</a>
				<a href="https://wa.me/447735379338" target="_blank" rel="noopener">WhatsApp</a>
				<a href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get A Quote</a>
			</div>
		</div>
	</div>
</footer>

<!-- Creative Mobile Thumb-Zone Floating Dock -->
<nav class="oc-mobile-dock" aria-label="Mobile Bottom Navigation">
	<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="oc-dock-item <?php echo is_front_page() ? 'is-active' : ''; ?>">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
		<span>Home</span>
	</a>
	<a href="<?php echo esc_url( home_url( '/services/' ) ); ?>" class="oc-dock-item <?php echo is_page( 'services' ) ? 'is-active' : ''; ?>">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
		<span>Services</span>
	</a>
	<a href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>" class="oc-dock-item oc-dock-item--primary <?php echo is_page( 'pricing' ) ? 'is-active' : ''; ?>">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="8" y1="14" y2="14"/><line x1="12" x2="12" y1="14" y2="14"/><line x1="16" x2="16" y1="14" y2="14"/><line x1="8" x2="8" y1="18" y2="18"/><line x1="12" x2="12" y1="18" y2="18"/><line x1="16" x2="16" y1="18" y2="18"/></svg>
		<span>Quote</span>
	</a>
	<a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>" class="oc-dock-item <?php echo is_page( 'about-us' ) ? 'is-active' : ''; ?>">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
		<span>About</span>
	</a>
	<button type="button" class="oc-dock-item" id="ocSheetOpenBtn" aria-expanded="false">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
		<span>More</span>
	</button>
</nav>

<!-- Mobile Slide-Up Bottom Sheet Drawer -->
<div class="oc-sheet-backdrop" id="ocMobileSheet" aria-hidden="true">
	<div class="oc-sheet" role="dialog" aria-modal="true" aria-label="Mobile Quick Menu">
		<div class="oc-sheet__handle"></div>
		<div class="oc-sheet__head">
			<div>
				<strong>Overcomer Logistics Ltd</strong>
				<p>71-75 Shelton Street, WC2H 9JQ · Mon–Sun</p>
			</div>
			<button type="button" class="oc-sheet__close" id="ocSheetCloseBtn" aria-label="Close">&times;</button>
		</div>
		<div class="oc-sheet__actions">
			<a class="oc-btn oc-btn--dark" href="tel:+447735379338">Call Now</a>
			<a class="oc-btn oc-btn--primary" href="https://wa.me/447735379338" target="_blank" rel="noopener">WhatsApp</a>
		</div>
		<div class="oc-sheet__links">
			<a href="<?php echo esc_url( home_url( '/faqs/' ) ); ?>">FAQs &amp; London Coverage <span>&rarr;</span></a>
			<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact Us &amp; Opening Hours <span>&rarr;</span></a>
			<a href="<?php echo esc_url( home_url( '/terms-and-conditions/' ) ); ?>">Terms &amp; Conditions <span>&rarr;</span></a>
			<a href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Privacy Policy <span>&rarr;</span></a>
			<button type="button" id="ocSheetThemeBtn">Switch Light / Dark Theme <span>Switch</span></button>
		</div>
	</div>
</div>

<?php wp_footer(); ?>
</body>
</html>
