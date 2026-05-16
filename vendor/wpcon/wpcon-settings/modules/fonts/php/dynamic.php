<?php
/** 
 * WPConstructor Settings Fonts Module dynamic functions file.
 *
 * This file handles the dynamic functions of the WPConstructor Settings
 * Fonts Module. 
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

namespace WPConSettings\Modules\Fonts;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

/**
 * Gets the block theme Fonts palette.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array $atts The attributes of the dynamic settings.
 * @return array An array of settings for the Fonts palette presets as radio.
 */
function get_block_theme_fonts( $atts ) {
	// Get global settings for the active theme (including typography).
	$theme_settings = wp_get_global_settings();
	$settings       = array();
	$value          = '';
	if ( isset( $atts['value'] ) ) {
		$value = $atts['value'] . '-';
	}
	foreach ( $theme_settings['typography']['fontFamilies'] as $typograghy_type => $fonts ) {
		foreach ( $fonts as $font ) {
			if ( isset( $font['fontFace'][0]['fontFamily'] ) ) {
				$settings[] = array(
					'type'  => 'radio',
					'label' => $font['fontFace'][0]['fontFamily'],
					'value' => $value . 'font-family-theme-preset-' . $font['slug'],
				);
			}
		}
	}
	return $settings;
}
