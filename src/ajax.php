<?php
/**
 * Send handler for WPConstructor Contact.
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

// AJAX handler.
add_action( 'wp_ajax_wpcn_contact_send', __NAMESPACE__ . '\\handle_ajax' );
add_action( 'wp_ajax_nopriv_wpcn_contact_send', __NAMESPACE__ . '\\handle_ajax' );

/**
 * Handles AJAX request.
 *
 * @version 1.0.0
 * @since 1.0.0
 */
function handle_ajax() {
	// Verify AJAX nonce for security.
	if ( ! check_ajax_referer( 'wpcn_contact_send', 'nonce', false ) ) {
		wp_send_json_error(
			'Security check failed.',
			403
		);
	}
}
