/* global jQuery, WPConSettingsModulesConfig */
jQuery(document).ready(function ($) {
	let resetTranslation = 'Reset';
	if (WPConSettingsModulesConfig) {
		if (WPConSettingsModulesConfig.colors) {
			if (WPConSettingsModulesConfig.colors.reset) {
				resetTranslation = WPConSettingsModulesConfig.colors.reset;
			}
		}
	}
	$('.wp-color-picker-field').each(function () {
		let data = {
			palettes: [],
		};
		if ($(this).data('params')) {
			data = $(this).data('params');
		}
		$(this).wpColorPicker({
			palettes: data.palettes,
		});
		$(this)
			.closest('.wp-picker-container')
			.find('.wp-picker-default')
			.attr('value', resetTranslation);
	});
});
