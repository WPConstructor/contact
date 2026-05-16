<?php
/** 
 * WPConstructor Multi Modals register script file.
 *
 * This file registers the Multi Modals script for use in WordPress plugin
 * or theme. Use 'wpcon-multi-modals' as a dependency or enqueue 'wpcon-multi-modals'. 
 *
 * @package    WPConMultiModals
 * @copyright  © 2024 by WPConstructor
 * @version    1.0.0 
 * @since      1.0.0 
 * @license    GPL-3.0+ http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Multi Modals.
 *
 * WPConstructor Multi Modals is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Multi Modals is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Multi Modals. If not, see <https://www.gnu.org/licenses/>.
 */

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}
if ( isset( $wpcon_use_version ) && false !== $wpcon_use_version && is_string( $wpcon_use_version ) ) {
	$wpcon_script_version = $wpcon_use_version;

	if ( version_compare( '9.9.9', $wpcon_use_version ) === -1 ) {
		if ( defined( 'WP_DEBUG' ) && true === WP_DEBUG ) {
			// phpcs:ignore
			trigger_error( "Version numbers have been manipulated to a very high version in register-newest-script.php. Please revert these changes after debugging.", E_USER_WARNING );
		}
	}

	// Reset if using multiple register newest scripts.
	$wpcon_use_version = false;
} else {
	// The version of the JavaScript file.
	$wpcon_script_version = '0.9.3';
}
// The minified JavaScript file name.
$wpcon_script_name_min = 'wpcon-multi-modals.min.js';

// The non-minified JavaScript file name.
$wpcon_script_name_non_min = 'wpcon-multi-modals.js';

// Use default plugin path or theme path if not defined or true.
if ( ! isset( $wpcon_script_url_path ) || true === $wpcon_script_url_path ) {
	$wpcon_script_url_path = '[root_plugin_theme]vendor/wpcon/wpcon-multi-modals/js/';
}
$wpcon_script_non_min      = '';
$wpcon_script_file_min     = '';
$wpcon_script_file_non_min = '';

if ( strpos( $wpcon_script_url_path, '[root_plugin_theme]' ) !== false ) {

	$wpcon_full_path = __DIR__;

	// Replace backslash with slash (needed when using Windows).
	$wpcon_full_path      = str_replace( '\\', '/', $wpcon_full_path );
	$wpcon_path_not_found = 0;

	// Loop twice once for plugin and once for theme.
	for ( $i = 0;$i <= 1;$i++ ) {
		if ( 0 === $i ) {
			$wpcon_root_directory = 'wp-content/plugins/';
		} else {
			$wpcon_root_directory = 'wp-content/themes/';
		}
		// Find the position of the plugins directory in the path.
		$wpcon_plugins_pos = strpos( $wpcon_full_path, $wpcon_root_directory );

		if ( false === $wpcon_plugins_pos ) {
			++$wpcon_path_not_found;
		} else {
			// Find the position of the first '/' after the plugins directory.
			$after_plugins_pos = strpos( $wpcon_full_path, '/', $wpcon_plugins_pos + strlen( $wpcon_root_directory ) );

			if ( false !== $after_plugins_pos ) {
				// Extract and return the base path.
				$wpcon_full_path = substr( $wpcon_full_path, 0, $after_plugins_pos + 1 );
			}
			// Gets the url or the root path.
			if ( 0 === $i ) {
				$wpcon_root_path_url = plugin_dir_url( trailingslashit( $wpcon_full_path ) . 'index.php' );
			} else {

				// Replaces (first) /wp-content/themes/ with /wp-content/plugins/ to get and use the plugin directory url.
				$wpcon_plugin_path = preg_replace( '/' . preg_quote( '/wp-content/themes/', '/' ) . '/', '/wp-content/plugins/', $wpcon_full_path, 1 );

				// Gets plugin dir path.
				$wpcon_root_path_url = plugin_dir_url( trailingslashit( $wpcon_plugin_path ) . 'index.php' );

				// Replaces (first) /wp-content/plugins/ with /wp-content/themes/.
				$wpcon_root_path_url = preg_replace( '/' . preg_quote( '/wp-content/plugins/', '/' ) . '/', '/wp-content/themes/', $wpcon_root_path_url, 1 );
			}
			$wpcon_file_path       = str_replace( '[root_plugin_theme]', $wpcon_full_path, $wpcon_script_url_path );
			$wpcon_script_url_path = str_replace( '[root_plugin_theme]', $wpcon_root_path_url, $wpcon_script_url_path );
			break;
		}
	}

	// The script has not been run below /wp-content/plugins or /wp-content/themes directory.
	if ( 2 === $wpcon_path_not_found ) {

		if ( defined( 'WP_DEBUG' ) && true === WP_DEBUG ) {
			// phpcs:ignore
			trigger_error( "Warning from register-newest-script.php: Root directory 'wp-content/plugins/' and 'wp-content/themes/' not found.", E_USER_WARNING );
		}
	}
}
$add_js_script = true;
if ( substr( $wpcon_script_url_path, strlen( $wpcon_script_url_path ) - 3, 3 ) === '.js' ) {
	$add_js_script = false;
}
if ( true === $add_js_script ) {
	$wpcon_script_url_path     = trailingslashit( $wpcon_script_url_path );
	$wpcon_file_path           = trailingslashit( $wpcon_file_path );
	$wpcon_script_non_min      = $wpcon_script_url_path . $wpcon_script_name_non_min;
	$wpcon_script_min          = $wpcon_script_url_path . $wpcon_script_name_min;
	$wpcon_script_file_min     = $wpcon_file_path . $wpcon_script_name_min;
	$wpcon_script_file_non_min = $wpcon_file_path . $wpcon_script_name_non_min;
} else {
	$wpcon_script_non_min = $wpcon_script_url_path;
}
$wpcon_script_min_exists = null;
if ( '' !== $wpcon_script_file_min ) {
	$wpcon_script_min_exists = file_exists( $wpcon_script_file_min );
}
$wpcon_script_non_min_exists = null;
if ( '' !== $wpcon_script_file_non_min ) {
	$wpcon_script_non_min_exists = file_exists( $wpcon_script_file_non_min );
}

/*
 * Loads the non-minified script if SCRIPT_DEBUG is set to true and the
 * file exists; otherwise, loads the minified version. If the minified
 * script does not exist, the non-minified version gets loaded.
 */
if ( defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG === true ) {
	if ( false === $wpcon_script_non_min_exists ) {
		$wpcon_script_url = $wpcon_script_min;
	} else {
		$wpcon_script_url = $wpcon_script_non_min;
	}
} elseif ( true === $wpcon_script_min_exists ) {
		$wpcon_script_url = $wpcon_script_min;
	// Loads the non-minified script if minified script does not exists.
} else {
	$wpcon_script_url = $wpcon_script_non_min;
}

// The global var to store version (key) and the script path (value).
global $wpcon_mm_versions_urls;

if ( ! isset( $wpcon_mm_versions_urls ) ) {
	$wpcon_mm_versions_urls = array();
}

$wpcon_mm_versions_urls[ $wpcon_script_version ] = $wpcon_script_url;

/**
 * Adds action after plugins are loaded.
 *
 * @version 1.0.0
 * @since 1.0.0
 */
add_action(
	'init',
	function () {
		$handle = 'wpcon-multi-modals';

		// Returns if script has already been registered.
		if ( wp_script_is( $handle, 'registered' ) ) {
			return;
		}
		global $wpcon_mm_versions_urls;

		// Gets the highest scroipt version.
		$version_keys = array_keys( $wpcon_mm_versions_urls );
		usort( $version_keys, 'version_compare' );
		$highest_version = end( $version_keys );

		$path_url = $wpcon_mm_versions_urls[ $highest_version ];

		// Register the script to add to dependencies or enqueue.
		wp_register_script(
			$handle,
			$path_url,
			array(),
			$highest_version,
			true
		);
	}
);
// Reset if using multiple register newest scripts.
$wpcon_script_url_path = true;
