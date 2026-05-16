<?php
/** 
 * WPConstructor Contact main file.
 *
 * This file serves as the main entry point for the WPConstructor Contact plugin.
 *
 * @package    WPConContact
 * @version    1.0.0 
 * @since      1.0.0
 * @copyright  © 2024 by WPConstructor
 * @license
 *
 * GPL-3.0+ http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Contact.
 *
 * WPConstructor Contact is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Contact is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Contact . If not, see <https://www.gnu.org/licenses/>.
 */

/*
@wordpress-plugin
Plugin Name: WPConstructor Contact
Plugin URI: https://wpconstructor.com/plugins/wpcon-contact/
Description: Simple AJAX contact form with reCAPTCHA and 5-minute submission cooldown.
Version: 0.2.0
Requires at least: 5.5.0
Requires PHP: 7.1.0
Author: WPConstructor
Author URI: https://wpconstructor.com
License: GPL-3.0+
Text Domain: wpcon-contact
Domain path: /languages
*/

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

define( 'WPCON_CONTACT_VERSION', '1.0.0' );
define( 'WPCON_CONTACT_DIR', plugin_dir_path( __FILE__ ) );
define( 'WPCON_CONTACT_URL', plugin_dir_url( __FILE__ ) );

require_once plugin_dir_path( __FILE__ ) . 'includes/wpcon-contact-settings.php';

// Track if the shortcode is used on the page.
global $wpcon_contact_shortcode_used;
$wpcon_contact_shortcode_used = false;

// Shortcode.
add_shortcode(
	'wpconstr_contact',
	function () use ( &$wpcon_contact_shortcode_used ) {
		$wpcon_contact_shortcode_used = true;

		ob_start(); ?>

	<form id="wpcon-contact-form">
		<?php if ( 'true' === $settings['name'] ) : ?>
			<p><input type="text" name="name" placeholder="<?php echo esc_attr__( 'Your Name', 'wpcon-contact' ); ?>" required></p>
		<?php endif; ?>

		<?php if ( 'true' === $settings['email'] ) : ?>
			<p><input type="email" name="email" placeholder="<?php echo esc_attr__( 'Your Email', 'wpcon-contact' ); ?>" required></p>
		<?php endif; ?>

		<?php if ( 'true' === $settings['subject'] ) : ?>
			<p><input type="text" name="subject" placeholder="<?php echo esc_attr__( 'Subject', 'wpcon-contact' ); ?>"></p>
		<?php endif; ?>

		<p><textarea name="message" placeholder="<?php echo esc_attr__( 'Your Message', 'wpcon-contact' ); ?>" required></textarea></p>

		<?php if ( ! empty( $settings['recaptcha'] ) ) : ?>
			<div class="g-recaptcha" data-sitekey="<?php echo esc_attr( $settings['recaptcha'] ); ?>"></div>
		<?php endif; ?>

		<p><button type="submit"><?php esc_html_e( 'Send Message', 'wpcon-contact' ); ?></button></p>
		<div id="wpcon-contact-result"></div>

		<noscript><p><?php esc_html_e( 'Please turn on Javascript to submit.', 'wpcon-contact' ); ?></p></noscript>
	</form>

		<?php
		return ob_get_clean();
	}
);

// Enqueue JS only if shortcode is present.
add_action(
	'wp_enqueue_scripts',
	function () {
		global $wpcon_contact_shortcode_used;
		if ( ! $wpcon_contact_shortcode_used ) {
			return;
		}
		wp_enqueue_script( 'wpcon-contact-js', WPCON_CONTACT_URL . 'assets/js/wpcon-contact.js', array( 'jquery' ), WPCON_CONTACT_VERSION, true );
		wp_localize_script(
			'wpcon-contact-js',
			'wpconContact',
			array(
				'ajaxurl' => admin_url( 'admin-ajax.php' ),
				'nonce'   => wp_create_nonce( 'wpcon_contact_nonce' ),
			)
		);
		wp_enqueue_script( 'google-recaptcha', 'https://www.google.com/recaptcha/api.js', array(), '1.0.0', true );
	}
);

// AJAX handler.
add_action( 'wp_ajax_wpcon_contact_send', 'wpcon_contact_handle_send' );
add_action( 'wp_ajax_nopriv_wpcon_contact_send', 'wpcon_contact_handle_send' );

/**
 * Handle AJAX contact form submission for WPConstructor Contact.
 *
 * Validates nonce, checks cooldown, verifies reCAPTCHA, sanitizes input, sends email,
 * and sets a transient to prevent rapid resubmission.
 *
 * @return void Outputs JSON response and exits.
 */
function wpcon_contact_handle_send() {
	// Verify AJAX nonce for security.
	check_ajax_referer( 'wpcon_contact_nonce', 'nonce' );

	// Ensure message field is present.
	if ( ! isset( $_POST['message'] ) ) {
		wp_send_json_error( __( 'Invalid submission.', 'wpcon-contact' ) );
	}

	// Check for 5-minute cooldown per IP address.
	if ( isset( $_SERVER['REMOTE_ADDR'] ) ) {
		$ip_address = sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) );
	} else {
		wp_send_json_error( 'Cannot determine IP address.' );
	}
	$last_sent = get_transient( 'wpcon_contact_last_' . $ip_address );
	if ( $last_sent ) {
		wp_send_json_error( __( 'You can only submit once every 5 minutes.', 'wpcon-contact' ) );
	}

	// Sanitize and extract form fields.
	$name      = sanitize_text_field( isset( $_POST['name'] ) ? wp_unslash( $_POST['name'] ) : '' );
	$email     = sanitize_email( isset( $_POST['email'] ) ? wp_unslash( $_POST['email'] ) : '' );
	$subject   = sanitize_text_field( isset( $_POST['subject'] ) ? wp_unslash( $_POST['subject'] ) : 'Message' );
	$message   = sanitize_textarea_field( wp_unslash( $_POST['message'] ) );
	$recaptcha = sanitize_text_field( isset( $_POST['recaptcha'] ) ? wp_unslash( $_POST['recaptcha'] ) : '' );

	// Verify reCAPTCHA if provided.
	if ( ! empty( $recaptcha ) && ! empty( $_POST['g-recaptcha-response'] ) ) {
		// Call Google reCAPTCHA API to verify user response.
		$response = wp_remote_get( "https://www.google.com/recaptcha/api/siteverify?secret={$recaptcha}&response=" . sanitize_text_field( wp_unslash( $_POST['g-recaptcha-response'] ) ) );
		$body     = json_decode( wp_remote_retrieve_body( $response ), true );
		if ( empty( $body['success'] ) ) {
			wp_send_json_error( __( 'reCAPTCHA verification failed.', 'wpcon-contact' ) );
		}
	}

	// Prepare email to send to site admin.
	$admin_email = get_option( 'admin_email' );
	$headers     = array( 'Content-Type: text/html; charset=UTF-8' );
	if ( ! empty( $email ) ) {
		$headers[] = "Reply-To: $name <$email>";
	}

	// Build email body and send.
	$body = nl2br( "From: $name\nEmail: $email\n\nMessage:\n$message" );
	wp_mail( $admin_email, $subject, $body, $headers );

	// Set transient to enforce cooldown for this IP.
	set_transient( 'wpcon_contact_last_' . $ip_address, time(), 5 * MINUTE_IN_SECONDS );

	// Return success response.
	wp_send_json_success( __( 'Message sent successfully!', 'wpcon-contact' ) );
}

/**
 * Get the current page or post ID in WordPress context.
 *
 * Returns the ID for the current queried object, handling posts page, front page,
 * singular posts/pages/custom types, and returns 0 for archives/search/404.
 *
 * @return int The current page or post ID, or 0 if not applicable.
 */
function wpcon_contact_get_current_page_id() {
	// If on the posts page (blog).
	if ( is_home() && ! is_front_page() ) {
		return (int) get_option( 'page_for_posts' );
	}

	// If on the front (start) page.
	if ( is_front_page() ) {
		$front_id = (int) get_option( 'page_on_front' );
		if ( $front_id ) {
			return $front_id;
		}
	}

	// For any other singular post/page/custom type.
	if ( is_singular() ) {
		return get_queried_object_id();
	}

	// Default (archives, search, 404, etc.).
	return 0;
}
