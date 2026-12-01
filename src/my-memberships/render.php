<?php
/**
 * "Mes adhésions" block: membership requests of the signed-in user.
 *
 * @var array $attributes Block attributes.
 */

if (!defined('ABSPATH')) {
	exit;
}
?>
<div <?php echo get_block_wrapper_attributes(); ?>>
	<?php if (!is_user_logged_in()) : ?>
		<p><?php esc_html_e('Connectez-vous pour voir vos adhésions.', 'wolf-membership'); ?></p>
		<a class="wp-element-button" href="<?php echo esc_url(wp_login_url(get_permalink() ?: home_url('/'))); ?>">
			<?php esc_html_e('Se connecter', 'wolf-membership'); ?>
		</a>
	<?php else : ?>
		<?php echo (new \Wolf\Memberships\Profile\MyMembershipsList())->render(); ?>
	<?php endif; ?>
</div>
