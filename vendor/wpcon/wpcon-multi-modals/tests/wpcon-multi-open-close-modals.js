/* global QUnit, WPConMultiModals, jQuery */
QUnit.module('WPConMultiModals.open-close', function () {
	QUnit.test(
		'Open and close 1 modal with setting elementId.',
		function (assert) {
			const done = assert.async();
			WPConMultiModals.open(
				{
					elementId: 'test-modal-content-1',
					focus: '#close-button',
					animation: 'zoom',
					animationDuration: 100,
				},
				'testModal'
			);
			setTimeout(
				function () {
					assert.ok(
						jQuery('.wpcon-mm-testModal').length === 1,
						'The modal should be open.'
					);
					assert.ok(
						jQuery(
							'.wpcon-mm-testModal .wpcon-mm-inner-content'
						).html() ===
							'This is a test of "test-modal-content-1".',
						'The modal should have content: "This is a test of "test-modal-content-1".".'
					);
					setTimeout(function () {
						WPConMultiModals.close('testModal');
						setTimeout(
							function () {
								assert.notOk(
									jQuery('.wpcon-mm-testModal').length === 1,
									'The modal should be close.'
								);
								done();
							},
							WPConMultiModals.getMaxAnimationDuration(
								'testModal',
								'out'
							) + 300
						);
					}, 1500);
				},
				WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
			);
		}
	);
	QUnit.test('Open and close 1 modal with content.', function (assert) {
		const done = assert.async();
		WPConMultiModals.open(
			{
				content: 'This is the content of the modal.',
				animationDuration: 100,
			},
			'testModal'
		);
		setTimeout(
			function () {
				assert.ok(
					jQuery('.wpcon-mm-testModal').length === 1,
					'The modal should be open.'
				);
				assert.ok(
					jQuery(
						'.wpcon-mm-testModal .wpcon-mm-inner-content'
					).html() === 'This is the content of the modal.',
					'The modal should have content: "This is the content of the modal.".'
				);
				setTimeout(function () {
					WPConMultiModals.close('testModal');
					setTimeout(
						function () {
							assert.notOk(
								jQuery('.wpcon-mm-testModal').length === 1,
								'The modal should be close.'
							);
							done();
						},
						WPConMultiModals.getMaxAnimationDuration(
							'testModal',
							'out'
						) + 300
					);
				}, 1500);
			},
			WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
		);
	});
});
