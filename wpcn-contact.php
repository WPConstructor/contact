<?php
/**
 * Plugin Name: WPConstructor Contact
 * Plugin URI: https://wpconstructor.com/plugins/wpconstructor-contact/
 * Description: WPConstructor Contact is a lightweight WordPress plugin that adds a customizable AJAX contact form with reCAPTCHA support, input persistence, and a 5-minute submission cooldown for spam protection.
 * Version: 0.4.3
 * Requires at least: 6.0
 * Requires PHP: 8.2
 * Author: WPConstructor
 * Author URI: https://wpconstructor.com
 * License: GPL-3.0-or-later http://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: wpcn-contact
 * Domain Path: /languages
 *
 * @package    WPConstructor\Contact
 */

/** 
 * WPConstructor Contact main file.
 *
 * This file handles the entry point of the WPConstructor Contact plugin.
 * It sets up a constants, class autoloading and calls the
 * \WPConstructor\Contact\Bootstrap Class which handles the bootstraping
 * of this plugin.
 *
 * @author     WPConstructor
 */

namespace WPConstructor\Contact;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

$main_file = __FILE__;

$plugin_version = require __DIR__ . '/vendor/wpconstructor/plugin-version/src/includes/plugin-version.php';

// If requirements are not met and the constant WPCONSTR_PLUGIN_VERSION_ALWAYS_RUN is not set or false, stop execution.
if ( false === $plugin_version ) {
	return; // Stop execution if requirements are not met.
}

define( 'WPCN_CONTACT_PLUGIN_VERSION', $plugin_version );
define( 'WPCN_CONTACT_DIR', plugin_dir_path( __FILE__ ) );
define( 'WPCN_CONTACT_URL', plugin_dir_url( __FILE__ ) );

require_once WPCN_CONTACT_DIR . 'vendor/autoload.php';
new Bootstrap();
