<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

use Wolf\Core\Plugin;

$container = Plugin::getContainer();

$labels = [
	1 => 'Lundi',
	2 => 'Mardi',
	3 => 'Mercredi',
	4 => 'Jeudi',
	5 => 'Vendredi',
	6 => 'Samedi',
	7 => 'Dimanche',
];

// Lessons of the campaign, from the API (campaign 1 unless the block says
// otherwise); nothing shown when the API fails
$campaignId = (int) ($attributes['campaignId'] ?? 1);
try {
	$registration = $container->get('wolf.use-case.bus')->execute('wolf-memberships.get_registration_for_campaign', [
		'campaign_id' => $campaignId,
	]);
	$lessons = $registration['lessons'] ?? [];
} catch (\Throwable $e) {
	error_log('[wolf-membership] Scheduler: ' . $e->getMessage());
	$lessons = [];
}

// Times: datetime strings from the API (timestamps in former data)
$time = static function ($value): string {
	if (is_numeric($value)) {
		return date('H:i', (int) $value);
	}
	$timestamp = is_string($value) ? strtotime($value) : false;

	return $timestamp === false ? '' : date('H:i', $timestamp);
};

$days = [];
foreach ($lessons as $lesson) {
	$lesson = (array) $lesson;
	if (!isset($lesson['day'], $labels[(int) $lesson['day']])) {
		continue;
	}
	$days[(int) $lesson['day']][] = [
		'title' => esc_html($lesson['title'] ?? ''),
		'lesson_start' => $time($lesson['lesson_start'] ?? null),
		'lesson_end' => $time($lesson['lesson_end'] ?? null),
	];
}

ksort($days);
?>


<div <?php echo get_block_wrapper_attributes(); ?>>
	<div class="scheduler-days">
		<?php
		foreach ($days as $day => $lessonsDay) {
			?>
			<div class="scheduler-day day-<?= $day; ?>">
				<div class="scheduler-day-title"><?= $labels[$day]; ?> </div>
				<div class="scheduler-day-lessons">
					<?php
					foreach ($lessonsDay as $lesson) {
						?>
						<div class="scheduler-lesson-title"><?= $lesson['title']; ?> </div>
						<div class="scheduler-lesson-time"><?= $lesson['lesson_start']; ?> - <?= $lesson['lesson_end']; ?> </div>
						<?php
					}
					?>
				</div>
			</div>
			<?php
		}
		?>
	</div>
</div>