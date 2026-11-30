<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * Payment page of a membership request (link of the approval email:
 * ?campaign_id=&request_id=&token=). Everything goes through the API.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

$campaignId = absint($_GET['campaign_id'] ?? 0);
$requestId = absint($_GET['request_id'] ?? 0);
$token = sanitize_text_field($_GET['token'] ?? '');

if (!$requestId || $token === '') {
	echo '<p>' . esc_html__('Invalid request or token.', 'wolf-membership') . '</p>';
	return;
}

$useCaseBus = \Wolf\Core\Plugin::getContainer()->get('wolf.use-case.bus');
$params = [
	'campaign_id' => $campaignId,
	'request_id' => $requestId,
	'token' => $token,
];

try {
	if (!empty($_GET['payment_method'])) {
		$res = $useCaseBus->execute('wolf-memberships.pay', $params + [
			'payment_method' => sanitize_text_field($_GET['payment_method']),
			'return_url' => get_permalink((int) get_option('wolf_membership_result_page', 0)),
		]);
	} else {
		$res = $useCaseBus->execute('wolf-memberships.pay', $params);
	}
} catch (\Throwable $e) {
	error_log('[wolf-membership] Payment page: ' . $e->getMessage());
	$res = ['error' => 'failed'];
}

$error = $res['error'] ?? null;
if ($error === 'not_found') {
	echo '<p>' . esc_html__('Invalid request or token.', 'wolf-membership') . '</p>';
	return;
}
if ($error === 'not_approved' || (!$error && ($res['status'] ?? null) !== null && $res['status'] !== 'approved')) {
	echo '<p>' . esc_html__('This request is not approved yet.', 'wolf-membership') . '</p>';
	return;
}
if ($error) {
	echo '<p>' . esc_html__('Failed to generate payment URL.', 'wolf-membership') . '</p>';
	return;
}

if (!empty($_GET['payment_method'])) {
	$redirectUrl = $res['redirect_url'] ?? null;
	if (!is_string($redirectUrl) || $redirectUrl === '') {
		echo '<p>' . esc_html__('Failed to generate payment URL.', 'wolf-membership') . '</p>';
		return;
	}
	// The block renders inside the page: headers are usually already sent
	if (!headers_sent()) {
		wp_redirect($redirectUrl);
		exit;
	}
	?>
	<div <?php echo get_block_wrapper_attributes(); ?>>
		<p>
			<a href="<?php echo esc_url($redirectUrl); ?>"><?php echo esc_html__('Continue to the payment', 'wolf-membership'); ?></a>
		</p>
		<script>window.location.href = <?php echo wp_json_encode($redirectUrl); ?>;</script>
	</div>
	<?php
	return;
}

$pageUrl = get_permalink(get_option('wolf_membership_pay_page', 0));
?>

<div <?php echo get_block_wrapper_attributes(); ?>>
	<p>
		<?php echo esc_html__('Please select a payment method to complete your registration:', 'wolf-membership'); ?>
	</p>
	<?php if (isset($res['total_amount'])) { ?>
		<p>
			<?php echo esc_html(number_format_i18n(((int) $res['total_amount']) / 100, 2) . ' €'); ?>
		</p>
	<?php } ?>
	<?php
	foreach ($res['payment_methods'] ?? [] as $method) {
		?>
		<div>
			<a href="<?php echo esc_url(add_query_arg([
				'campaign_id' => $campaignId,
				'request_id' => $requestId,
				'token' => $token,
				'payment_method' => $method['id'],
			], $pageUrl)); ?>">
				<?php echo esc_html($method['title']); ?>
			</a>
		</div>
		<?php
	}
	?>
</div>
