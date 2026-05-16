<?php
/** 
 * WPConstructor Settings Colors Module dynamic functions file.
 *
 * This file handles the dynamic functions of the WPConstructor Settings
 * Colors Module. 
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

namespace WPConSettings\Modules\Colors;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

/**
 * Gets the block theme color palette.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array $setting The attributes of the dynamic settings.
 * @return array An array of settings for the color palette presets as radio.
 */
function get_block_theme_color_palette( $setting = array() ) {
	$global_settings = wp_get_global_settings();
	$preset_colors   = $global_settings['color']['palette'];
	$settings        = array();
	$value           = '';
	if ( isset( $setting['value'] ) ) {
		$value = $setting['value'] . '-';
	}
	$key = '';
	if ( ! empty( $setting['key'] ) ) {
		$key = $setting['key'];
	}
	foreach ( $preset_colors['theme'] as $color ) {
		$settings[] = array(
			'type'  => 'radio',
			'label' => '<span class="wpcon-s-color-box" style="background-color:' . $color['color'] . ';"></span><span class="wpcon-s-block-theme-palette-label">' . $color['name'] . '</span>',
			'value' => $value . 'preset-color-' . $color['slug'],
			'key'   => $key,
		);
	}
	return $settings;
}

/**
 * Gets color picker.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array  $setting The attributes of the dynamic settings.
 * @param array  $vars The vars like name and value.
 * @param string $section_id The section id.
 * @param bool   $add_05_indent The indention.
 * @return void
 */
function color_picker( $setting = array(), $vars = array(), $section_id = '', $add_05_indent = false ) {
	static $wpcon_s_color_picker_counter = 0;
	++$wpcon_s_color_picker_counter;
	// phpcs:ignore
	echo '<div class="wpcon-s-color-picker-container" id="wpcon-s-color-picker-' . $wpcon_s_color_picker_counter . '-container">';
	$name  = $vars[1];
	$value = $vars[2];
	if ( isset( $setting['default'] ) && ! empty( $setting['default'] ) ) {
		$default = $setting['default'];
	} else {
		$default = '#ffffff';
	}
	if ( '' === $value ) {
		$value = $default;
	}
	$classes        = array( 'wp-color-picker-field' );
	$var_array      = \WPConSettings\output_start( $setting, $section_id, $add_05_indent, $classes );
	$html_atts      = $var_array[0];
	$label_end_done = $var_array[1];
	if ( ! $label_end_done ) {
		echo '</label>';
	}
	$data_array = array();
	if ( isset( $setting['params'] ) && isset( $setting['params']['palettes'] ) ) {
		$data_array['palettes'] = $setting['params']['palettes'];
	} else {
		$data_array['palettes'] = array();
	}
	$data_json_string = wp_json_encode( $data_array );
	// phpcs:ignore
	echo ' <input data-params="'.esc_attr($data_json_string).'" id="wpcon-s-color-picker-'. $wpcon_s_color_picker_counter . '"'. $html_atts . ' type="text" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '" data-default-color="' . esc_attr( $value ) . '" />';
	echo '</p>';
	echo '</div>';
}
