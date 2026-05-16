<?php
/** 
 * WPConstructor Multi Modals update versions PHP file.
 *
 * This file updates all versions of WPConstructor Multi Modals.  
 *
 * @package    WPConMultiModals
 *
 * @copyright  (c) 2024 by WPConstructor
 * @license    GPL-3.0-or-later
 * @version    1.0.0 
 * @since      1.0.0 
 */

/**
 * This file is part of WPconstructor Multi Modals.
 *
 * WPconstructor Multi Modals is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPconstructor Multi Modals is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPconstructor Multi Modals. If not, see <https://www.gnu.org/licenses/>.
 */
if ( ! ( php_sapi_name() === 'cli' || defined( 'STDIN' ) ) ) {
	echo "This script must run from the command line.\n";
	exit();
}
// Get the command-line arguments.
$args = $argv;

// Remove the script name from the arguments.
array_shift( $args );

// Check if there are arguments.
if ( count( $args ) > 0 ) {
	$version = $args[0];
	if ( ! is_valid_version( $version ) ) {
        // phpcs:ignore
		echo "The provided version ($version) is not a valid version number.\n";
		exit();
	}
} else {
	echo "The version argument is missing. Please provide the new version of WPConstructor Multi Modals that you wish to update.\n";
	exit();
}

/**
 * Validates if a version number is a valid string in the format X.Y.Z.
 *
 * @param mixed $version The version number to check.
 * @return bool True if it's a valid version string, false otherwise.
 */
function is_valid_version( $version ) {
	// Check if it's a string and follows the version pattern X.Y.Z (e.g., 2.0.1).
	if ( is_string( $version ) && preg_match( '/^\d+\.\d+\.\d+$/', $version ) ) {
		return true;
	}
	return false;
}

/**
 * Searches for a string or regex in a file and replaces the first occurrence, then saves the file.
 *
 * @param string $file    The path to the file to be searched and modified.
 * @param string $search  The search string or regex pattern to find.
 * @param string $replace The replacement string.
 * @param string $check_regex The regex to check if already updated.
 * @return bool|null          Returns true on success or false on failure. Null if already updated (using $check_regex).
 */
function search_and_replace_first_in_file( $file, $search, $replace, $check_regex ) {
	// Check if the file exists and is readable.
	if ( ! file_exists( $file ) || ! is_readable( $file ) ) {
		return false;
	}

	// Read the file content into a string.
    // phpcs:ignore
	$file_contents = file_get_contents( $file );
	if ( false === $file_contents ) {
		return false;
	}

	$ret = true;
	if ( preg_match( $check_regex, $file_contents ) === 1 ) {
		$ret = null;
	}

	// Search for the first occurrence using preg_replace with a limit of 1.
	$new_content = preg_replace( $search, $replace, $file_contents, 1 );

	// If no replacements were made, return false.
	if ( null === $new_content || $new_content === $file_contents ) {
		if ( null === $ret ) {
			return null;
		}
		return false;
	}

	// Write the modified content back to the file.
    // phpcs:ignore
	$result = file_put_contents( $file, $new_content );

	// Return true if the file was successfully saved.
	return false !== $result;
}

$file        = '../wp-includes/register-newest-script.php';
$search_reg  = '/\\$wpcon_script_version\\s*=\\s*\'.*?\'/'; // Regular expression or string to search for.
$check_regex = '/\\$wpcon_script_version\\s*=\\s*\'' . preg_quote( $version, '/' ) . '\'/';
$replace     = '$wpcon_script_version = \'' . $version . '\'';    // Text to replace the first occurrence.
do_file_replace( $file, $search_reg, $replace, $check_regex );

$file        = '../js/wpcon-multi-modals.js';
$search_reg  = '/@version\\s*\\d+\\.\\d+\\.\\d+/'; // Regular expression or string to search for.
$check_regex = '/@version\\s*' . preg_quote( $version, '/' ) . '/';
$replace     = '@version ' . $version . '';    // Text to replace the first occurrence.
do_file_replace( $file, $search_reg, $replace, $check_regex );

$file        = '../js/wpcon-multi-modals.js';
$search_reg  = '/const currentVersion\\s*=\\s*\'.*?\'/'; // Regular expression or string to search for.
$check_regex = '/const currentVersion\\s*=\\s*\'' . preg_quote( $version, '/' ) . '\'/';
$replace     = 'const currentVersion = \'' . $version . '\'';    // Text to replace the first occurrence.
do_file_replace( $file, $search_reg, $replace, $check_regex );

$file        = '../js/wpcon-multi-modals.js';
$search_reg  = '/version\\s*:\\s*\'.*?\'/'; // Regular expression or string to search for.
$check_regex = '/version\\s*:\\s*\'' . preg_quote( $version, '/' ) . '\'/';
$replace     = 'version: \'' . $version . '\'';    // Text to replace the first occurrence.
do_file_replace( $file, $search_reg, $replace, $check_regex );

/**
 * Funcion to replace in files.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $file The file path.
 * @param string $search_reg The search reg.
 * @param string $replace The replace string.
 * @param string $check_regex The regex to check if already updated.
 *
 * @return void
 */
function do_file_replace( $file, $search_reg, $replace, $check_regex ) {
	$success = search_and_replace_first_in_file( $file, $search_reg, $replace, $check_regex );
	if ( true === $success ) {
		//phpcs:ignore
        echo 'Replacement to "'.$replace.'" in file ' . $file . ' successful!'. "\n";
	} elseif ( false === $success ) {
        //phpcs:ignore
		echo 'Replacement to "'.$replace.'" in file ' . $file . ' failed!' . "\n";
	} else {
        //phpcs:ignore
		echo 'The replacement string "'.$replace.'" in file ' . $file . ' seems to be already updated!' . "\n";
	}
}
