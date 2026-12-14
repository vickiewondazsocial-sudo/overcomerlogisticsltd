<?php
/**
 * Contact Us Page Template (slug: contact)
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-section">
	<div class="oc-container">
		<p class="oc-eyebrow">Contact Overcomer Logistics Ltd</p>
		<h1 class="oc-h1" style="max-width:740px;">Speak Directly With Our London Team</h1>
		<p class="oc-lead" style="margin-top:12px;max-width:620px;">
			Call, send a WhatsApp message, or fill in the form below for a clear quote on domestic, end-of-tenancy, builder sparkle, or office cleaning.
		</p>

		<div class="oc-grid-2" style="margin-top:36px;align-items:start;">
			<div style="display:grid;gap:20px;">
				<div class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:11px;">DIRECT CONTACT</span>
					<h2 class="oc-h3" style="margin-top:8px;">Phone, WhatsApp &amp; Email</h2>
					<ul class="oc-footer__list" style="margin-top:14px;">
						<li><strong>Phone:</strong> <a class="oc-mono oc-accent-link" href="tel:+447735379338">+44 7735 379338</a></li>
						<li><strong>WhatsApp:</strong> <a class="oc-accent-link" href="https://wa.me/447735379338" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
						<li><strong>Email:</strong> <a href="mailto:info@overcomerlogisticsltd.com">info@overcomerlogisticsltd.com</a></li>
						<li><strong>Registered Office:</strong> <span class="oc-mono">71-75 Shelton Street, London, England, WC2H 9JQ</span></li>
					</ul>
				</div>

				<div class="oc-card">
					<span class="oc-mono" style="color:var(--teal);font-size:11px;">OPENING HOURS</span>
					<h2 class="oc-h3" style="margin-top:8px;">When We Operate</h2>
					<ul class="oc-footer__list" style="margin-top:14px;">
						<li><strong>Monday – Friday:</strong> 7:30am – 10:00pm</li>
						<li><strong>Saturday:</strong> 7:30am – 6:00pm</li>
						<li><strong>Sunday:</strong> 9:00am – 12:00pm</li>
					</ul>
				</div>
			</div>

			<div class="oc-card">
				<span class="oc-mono" style="color:var(--teal);font-size:11px;">SEND AN ENQUIRY</span>
				<h2 class="oc-h3" style="margin-top:8px;">Request Your Cleaning Quote</h2>
				<form data-oc-ajax-form style="margin-top:18px;display:grid;gap:14px;">
					<div class="oc-field">
						<label for="ct-name">Your Name</label>
						<input id="ct-name" name="name" type="text" class="oc-input" placeholder="Full name" required />
					</div>
					<div class="oc-field">
						<label for="ct-phone">Phone / WhatsApp</label>
						<input id="ct-phone" name="phone" type="tel" class="oc-input" placeholder="+44 7..." required />
					</div>
					<div class="oc-field">
						<label for="ct-email">Email</label>
						<input id="ct-email" name="email" type="email" class="oc-input" placeholder="you@example.com" />
					</div>
					<div class="oc-field">
						<label for="ct-service">Cleaning Service</label>
						<select id="ct-service" name="service" class="oc-select">
							<option value="Domestic Cleaning">Domestic Cleaning</option>
							<option value="End of Tenancy Cleaning">End of Tenancy Cleaning</option>
							<option value="Builder / Sparkle Cleaning">Builder / Sparkle Cleaning</option>
							<option value="Commercial & Office Cleaning">Commercial &amp; Office Cleaning</option>
						</select>
					</div>
					<div class="oc-field">
						<label for="ct-postcode">Postcode</label>
						<input id="ct-postcode" name="postcode" type="text" class="oc-input" placeholder="e.g. WC2H 9JQ" />
					</div>
					<div class="oc-field">
						<label for="ct-message">Property Details &amp; Preferred Date</label>
						<textarea id="ct-message" name="message" rows="4" class="oc-textarea" placeholder="Tell us property size, bedrooms, or special requests..."></textarea>
					</div>
					<button type="submit" class="oc-btn oc-btn--primary">Send Message</button>
					<p style="font-size:12px;color:var(--ink-muted);margin:0;">
						By sending an enquiry, you agree we may reply regarding your cleaning request in line with our <a class="oc-accent-link" href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Privacy Policy</a> and <a class="oc-accent-link" href="<?php echo esc_url( home_url( '/terms-and-conditions/' ) ); ?>">Terms &amp; Conditions</a>.
					</p>
					<div class="oc-form-feedback" role="status" aria-live="polite"></div>
				</form>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
