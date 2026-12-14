<?php
/**
 * Terms and Conditions Page Template (slug: terms-and-conditions)
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-section">
	<div class="oc-container" style="max-width:860px;">
		<p class="oc-eyebrow animate-fade-in delay-100">Legal &amp; Booking Terms</p>
		<h1 class="oc-h1">
			<span class="animate-word-pop delay-200">Terms</span>
			<span class="animate-word-pop delay-300">and</span>
			<span class="animate-word-pop delay-400">Conditions</span>
		</h1>
		<p class="oc-lead animate-text-reveal delay-500" style="margin-top:14px;">
			Clear terms for domestic, end of tenancy, builder/sparkle and commercial cleaning booked with Overcomer Logistics Ltd.
		</p>

		<div style="margin-top:36px;display:grid;gap:18px;">
			<?php
			$terms = array(
				array( '01', 'Services', 'Overcomer Logistics Ltd provides domestic, end of tenancy, builder/sparkle and commercial cleaning. We confirm exactly what is included when you book.' ),
				array( '02', 'Prices', 'Website prices are guides. We give you a clear price or estimate before work starts, and we never add charges without your agreement.' ),
				array( '03', 'Booking', 'Book by phone, WhatsApp or our online form. Your booking is confirmed once we agree the date, time, service and price with you in writing. Please give accurate details about the property.' ),
				array( '04', 'Payment', 'Payment is due on completion by bank transfer, card or cash. We may ask for a deposit on larger jobs.' ),
				array( '05', 'Cancelling or changing', "Give us at least 24 hours' notice and there is no charge. After that, or if we cannot access the property, we may charge 50% of the booked price. If you booked online or by phone, you may have a 14-day legal right to cancel; if you ask us to start within that period, you pay for work already done. If we cancel, we will offer a new date or refund any deposit." ),
				array( '06', 'Access and preparation', 'Make sure we can enter at the agreed time with water and electricity on, and put away valuables, cash and fragile items. For end of tenancy cleans, the property should be empty of your belongings.' ),
				array( '07', 'Supplies', 'We bring all products and equipment, included in the price.' ),
				array( '08', 'Not included', 'Unless agreed in advance, we do not move heavy furniture, clean outside windows or areas above reachable height, remove rubbish, or treat damaged surfaces. Some stains cannot be fully removed, though we will do our best.' ),
				array( '09', 'End of tenancy', "We clean to a high standard, but cannot guarantee your deposit will be returned, as that is your landlord's or agent's decision. If they raise a problem with our work, tell us within 48 hours with photos or their list, and we will re-clean those areas free of charge." ),
				array( '10', 'Builder/sparkle cleaning', 'Building and dust-heavy work must be finished before we start. Tell us about any site hazards. If a site is unsafe, we may refuse to start or leave, and charge for time lost.' ),
				array( '11', 'Our standard and complaints', 'We work with reasonable care and skill. If you are unhappy, tell us within 48 hours, with photos if possible, and we will re-clean. If we cannot put it right, we will agree a fair reduction or refund. Your legal rights are unaffected.' ),
				array( '12', 'Damage and loss', 'Report any damage as soon as possible with photos, and we will handle genuine claims fairly. We are not responsible for existing faults, normal wear and tear, or cash and valuables left unsecured.' ),
				array( '13', 'Liability', 'Nothing here limits our liability for death or personal injury caused by our negligence, for fraud, or for anything the law does not allow us to limit. We are not responsible for delays outside our control, such as severe weather, illness or travel disruption.' ),
				array( '14', 'Respect and safety', 'Please treat our team with respect and keep pets safely away while we clean. We may stop a job and charge for time worked if our staff face abuse, threats or unsafe conditions.' ),
				array( '15', 'Your information', 'We use your details only to quote, book and carry out your cleaning, and never sell them. See our Privacy Policy.' ),
				array( '16', 'Changes and law', 'We may update these terms; the version in place when you book applies. These terms are governed by the law of England and Wales.' ),
			);
			foreach ( $terms as $row ) :
				?>
				<article class="oc-card oc-reveal">
					<span class="oc-mono" style="color:var(--teal);font-size:12px;"><?php echo esc_html( $row[0] ); ?>.</span>
					<h2 class="oc-h3" style="margin-top:6px;"><?php echo esc_html( $row[1] ); ?></h2>
					<p style="margin-top:8px;font-size:15px;color:var(--ink-muted);">
						<?php echo esc_html( $row[2] ); ?>
						<?php if ( '15' === $row[0] ) : ?>
							<a class="oc-accent-link" href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Read Privacy Policy &rarr;</a>
						<?php endif; ?>
					</p>
				</article>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<?php
get_footer();
