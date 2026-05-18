<?php
/**
 * HTTP handler for WPConstructor Contact.
 *
 * This file contains the logic for handling contact form submissions via HTTP.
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

/**
 * Handles HTTP request.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return void
 */
function http_request() {
	check_http_request();
}
