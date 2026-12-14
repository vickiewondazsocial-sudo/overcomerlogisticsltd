<?php
/**
 * Header Template
 *
 * @package overcomer-theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$current_path = trim( parse_url( add_query_arg( array() ), PHP_URL_PATH ), '/' );
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link rel="preload" as="image" href="<?php echo overcomer_img_url( 'ref_hero_cleaner_1797269111650.jpg' ); ?>" />
	<script>
		(function(){try{var s=localStorage.getItem('overcomer-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d)){document.documentElement.classList.add('dark');}}catch(e){}})();
	</script>
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'oc-body' ); ?>>
<?php wp_body_open(); ?>

<a class="oc-skip" href="#oc-main"><?php esc_html_e( 'Skip to content', 'overcomer-theme' ); ?></a>

<header class="oc-header animate-fade-in delay-100">
	<div class="oc-container oc-header__inner">
		<a class="oc-brand animate-slide-in-left delay-100" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			Overcomer Logistics Ltd
		</a>

		<nav class="oc-nav animate-fade-in delay-200" aria-label="Primary">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="oc-nav__link <?php echo is_front_page() ? 'is-active' : ''; ?>">Home</a>
			<a href="<?php echo esc_url( home_url( '/services/' ) ); ?>" class="oc-nav__link <?php echo is_page( 'services' ) ? 'is-active' : ''; ?>">Services</a>
			<a href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>" class="oc-nav__link <?php echo is_page( 'pricing' ) ? 'is-active' : ''; ?>">Pricing</a>
			<a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>" class="oc-nav__link <?php echo is_page( 'about-us' ) ? 'is-active' : ''; ?>">About Us</a>
			<a href="<?php echo esc_url( home_url( '/faqs/' ) ); ?>" class="oc-nav__link <?php echo is_page( 'faqs' ) ? 'is-active' : ''; ?>">FAQs</a>
			<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="oc-nav__link <?php echo is_page( 'contact' ) ? 'is-active' : ''; ?>">Contact Us</a>
		</nav>

		<div class="oc-header__actions animate-fade-in delay-300">
			<a class="oc-phone-pill" href="tel:+447735379338">+44 7735 379338</a>
			<a class="oc-mobile-call" href="tel:+447735379338" aria-label="Call Overcomer Logistics">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
			</a>
			<button type="button" class="oc-theme-btn" id="ocThemeToggle" aria-label="Toggle dark mode">
				<svg class="oc-icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
				<svg class="oc-icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
			</button>
			<a class="oc-btn oc-btn--primary oc-header__cta" href="<?php echo esc_url( home_url( '/pricing/' ) ); ?>">Get A Quote</a>
		</div>
	</div>
	<div class="oc-scroll-progress" id="ocScrollProgress" aria-hidden="true"></div>
</header>

<main id="oc-main">
