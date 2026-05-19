<?php
/**
 * Main handler for WPConstructor Contact.
 *
 * This file contains the logic for handling contact form submissions via AJAX or HTTP.
 *
 * @package WPConstructor\Contact
 * @author WPConstructor
 * @license GPL-3.0-or-later
 * @version 1.0.0
 * @since 1.0.0
 */

namespace WPConstructor\Contact;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

require WPCN_CONTACT_DIR . 'src/check.php';
require WPCN_CONTACT_DIR . 'src/ajax.php';

// The nonce gets checked afterwoods.
// phpcs:ignore
if (! wp_doing_ajax() && isset( $_GET['action'] ) && sanitize_text_field( wp_unslash( $_GET['action'] ) ) === 'wpcn_contact_send'
) {
	require WPCN_CONTACT_DIR . 'src/http.php';
	http_request();
}

/**
 * Handle AJAX contact form submission for WPConstructor Contact.
 *
 * Validates nonce, checks cooldown, verifies reCAPTCHA, sanitizes input, sends email,
 * and sets a transient to prevent rapid resubmission.
 *
 * @param bool $is_ajax If it is a ajax call.
 * @return void Outputs JSON response and exits.
 */
function contact_handle_send() {
	// Verify AJAX nonce.
	if ( ! check_ajax_referer( 'wpcn_contact_send', 'wpcn_nonce', false ) ) {
		error( __( 'Security check failed.', 'wpcn-contact' ) );
	}

	// Honeypot check.
	if ( ! empty( $_POST['wpcn_website'] ) ) {
		error( __( 'Bot detected!', 'wpcn-contact' ) );
	}

	// Extract and sanitize input.
	$name      = sanitize_text_field( $_POST['wpcn_name'] ?? '' );
	$email     = sanitize_email( $_POST['wpcn_email'] ?? '' );
	$subject   = sanitize_text_field( $_POST['wpcn_subject'] ?? '' );
	$message   = sanitize_textarea_field( $_POST['wpcn_message'] ?? '' );
	$recaptcha = sanitize_text_field( $_POST['wpcn_recaptcha'] ?? '' );
	$ip        = get_ip();

	if ( ! check_cool_down( $ip ) ) {
		error( __( 'Please wait before sending another message.', 'wpcn-contact' ) );
	}

	$success = check_recaptcha( $recaptcha, $ip );

	if ( false === $success ) {
		error( __( 'reCAPTCHA verification failed. Please retry.', 'wpcn_contact' ) );
	}

	// Prepare email to send to site admin.
	$email_to = get_option( 'admin_email' );
	$headers  = array( 'Content-Type: text/html; charset=UTF-8' );
	if ( ! empty( $email ) ) {
		$headers[] = "Reply-To: $name <$email>";
	}

	// Build email body and send.
	$body = nl2br( "From: $name\nEmail: $email\n\nMessage:\n$message" );
	wp_mail( $email_to, $subject, $body, $headers );

	// Set transient to enforce cooldown for this IP.
	set_cool_down( $ip );

	// Return success response.
	wp_send_json_success( __( 'Message sent successfully!', 'wpcn-contact' ) );
}

/**
 * Does an error for AJAX or http.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $message The message of the error.
 *
 * @return void
 */
function error( $message ) {
	if ( ! \wp_doing_ajax() ) {
		global $wpcn_contact_error_message;
		$wpcn_contact_error_message = $message;
	} else {
		\wp_send_json_error( $message );
	}
}

/**
 * Runnes on success and sends the email.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $message The message of success.
 *
 * @return void
 */
function success( $message ) {
	if ( ! \wp_doing_ajax() ) {
		global $wpcn_contact_success_message;
		$wpcn_contact_success_message = $message;
	} else {
		\wp_send_json_success( $message );
	}
}
