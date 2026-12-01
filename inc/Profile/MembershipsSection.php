<?php

namespace Wolf\Memberships\Profile;

/**
 * "Mes adhésions" section of the profile page (wolf-profile plugin): a link
 * to the page that shows the "Mes adhésions" block, whose id is in the
 * wolf_membership_my_memberships_page option (created by Migration_0_0_10).
 */
class MembershipsSection
{
    public const PAGE_OPTION = 'wolf_membership_my_memberships_page';

    public function register(): void
    {
        add_filter('wolf_profile_blocks', function (array $blocks) {
            $blocks['memberships'] = [
                'title' => __('Mes adhésions', 'wolf-membership'),
                'priority' => 20,
                'render' => [$this, 'render'],
            ];
            return $blocks;
        });
    }

    /** Empty (section hidden) when the page is not set or not published. */
    public function render(): string
    {
        $pageId = (int) get_option(self::PAGE_OPTION, 0);
        if ($pageId <= 0 || get_post_status($pageId) !== 'publish') {
            return '';
        }

        $url = get_permalink($pageId);
        if (!is_string($url) || $url === '') {
            return '';
        }

        ob_start();
        ?>
        <p><?php esc_html_e('Suivez vos demandes d\'adhésion au club.', 'wolf-membership'); ?></p>
        <a class="wp-element-button" href="<?php echo esc_url($url); ?>"><?php esc_html_e('Voir mes adhésions', 'wolf-membership'); ?></a>
        <?php
        return (string) ob_get_clean();
    }
}
