<?php
/**
 * Main Index Fallback Template
 *
 * @package overcomer-theme
 */

get_header();
?>

<section class="oc-section">
	<div class="oc-container" style="max-width:860px;">
		<?php
		if ( have_posts() ) :
			while ( have_posts() ) :
				the_post();
				?>
				<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
					<h1 class="oc-h1"><?php the_title(); ?></h1>
					<div style="margin-top:24px;color:var(--ink-muted);">
						<?php the_content(); ?>
					</div>
				</article>
				<?php
			endwhile;
		else :
			?>
			<h1 class="oc-h1">Overcomer Logistics Ltd</h1>
			<p class="oc-lead" style="margin-top:14px;">Professional London cleaning services. Visit our <a class="oc-accent-link" href="<?php echo esc_url( home_url( '/' ) ); ?>">home page</a> or <a class="oc-accent-link" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">request a quote</a>.</p>
			<?php
		endif;
		?>
	</div>
</section>

<?php
get_footer();
