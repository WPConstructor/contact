<?php
/** 
 * WPConstructor Settings Reset Module dynamic functions file.
 *
 * This file handles the dynamic functions of the WPConstructor Settings
 * Reset Module. 
 *
 * @package    WPConSettings
 * @version    1.0.0 
 * @since      1.0.0 
 * @copyright  © 2024 by WPConstructor
 * @license    
 *
 * GPL-3.0+ http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Settings.
 *
 * WPConstructor Settings is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Settings is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Settings. If not, see <https://www.gnu.org/licenses/>.
 */

namespace WPConSettings\Modules\Reset;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

/**
 * Gets the reset button.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return array An array of settings for the reset section.
 */
function reset_button() {
	$settings = array();
	$label    = '';
	if ( isset( $atts['label'] ) ) {
		$label = $atts['label'];
	}
	$settings[] = array(
		'type'    => 'button',
		'label'   => $label,
		'onclick' => 'alert(\'true\');',
	);
	return $settings;
}
