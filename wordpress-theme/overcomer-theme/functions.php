<?php
/**
 * Overcomer Logistics Ltd Theme Functions
 *
 * @package overcomer-theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'OVERCOMER_THEME_VERSION', '2.0.0' );

function overcomer_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);

	register_nav_menus(
		array(
			'primary' => __( 'Primary Navigation', 'overcomer-theme' ),
			'footer'  => __( 'Footer Navigation', 'overcomer-theme' ),
		)
	);
}
add_action( 'after_setup_theme', 'overcomer_theme_setup' );

function overcomer_theme_assets() {
	wp_enqueue_style(
		'overcomer-google-fonts',
		'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'overcomer-theme-main',
		get_template_directory_uri() . '/assets/css/theme.css',
		array( 'overcomer-google-fonts' ),
		OVERCOMER_THEME_VERSION
	);

	wp_enqueue_script(
		'overcomer-theme-js',
		get_template_directory_uri() . '/assets/js/theme.js',
		array(),
		OVERCOMER_THEME_VERSION,
		true
	);

	wp_localize_script(
		'overcomer-theme-js',
		'OvercomerTheme',
		array(
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => wp_create_nonce( 'overcomer_enquiry_nonce' ),
			'homeUrl' => esc_url( home_url( '/' ) ),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'overcomer_theme_assets' );

/**
 * Helper to resolve asset URLs cleanly inside the theme
 */
function overcomer_img_url( $filename ) {
	return esc_url( get_template_directory_uri() . '/assets/images/' . ltrim( $filename, '/' ) );
}

/**
 * AJAX Enquiry Handler for Callback, Pricing Booking, and Contact Forms
 */
function overcomer_handle_enquiry_ajax() {
	check_ajax_referer( 'overcomer_enquiry_nonce', 'nonce' );

	$name     = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
	$phone    = isset( $_POST['phone'] ) ? sanitize_text_field( wp_unslash( $_POST['phone'] ) ) : '';
	$email    = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	$service  = isset( $_POST['service'] ) ? sanitize_text_field( wp_unslash( $_POST['service'] ) ) : 'General Cleaning';
	$postcode = isset( $_POST['postcode'] ) ? sanitize_text_field( wp_unslash( $_POST['postcode'] ) ) : '';
	$message  = isset( $_POST['message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) ) : '';

	if ( empty( $name ) || empty( $phone ) ) {
		wp_send_json_error( array( 'message' => 'Please enter your name and phone number.' ), 400 );
	}

	$to      = get_option( 'admin_email', 'info@overcomerlogisticsltd.com' );
	$subject = sprintf( '[Overcomer Logistics] New %s Enquiry from %s', $service, $name );
	$body    = "Name: {$name}\nPhone: {$phone}\nEmail: {$email}\nService: {$service}\nPostcode: {$postcode}\n\nNotes:\n{$message}\n";
	$headers = array( 'Content-Type: text/plain; charset=UTF-8' );
	if ( ! empty( $email ) && is_email( $email ) ) {
		$headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
	}

	wp_mail( $to, $subject, $body, $headers );

	$ref = 'OL-' . wp_rand( 100000, 999999 );
	wp_send_json_success( array( 'reference' => $ref ) );
}
add_action( 'wp_ajax_overcomer_enquiry', 'overcomer_handle_enquiry_ajax' );
add_action( 'wp_ajax_nopriv_overcomer_enquiry', 'overcomer_handle_enquiry_ajax' );
