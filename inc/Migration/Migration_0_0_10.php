<?php

namespace Wolf\Memberships\Migration;

use Wolf\Core\Migration\MigrationInterface;
use Wolf\Memberships\Profile\MembershipsSection;

/**
 * "Mes adhésions" page (membership requests of the signed-in user), linked
 * from the profile page.
 */
class Migration_0_0_10 implements MigrationInterface
{
    public function up()
    {
        $name = MembershipsSection::PAGE_OPTION;
        $pageId = (int) get_option($name, 0);

        if ($pageId > 0 && get_post($pageId)) {
            return;
        }

        $pageId = wp_insert_post([
            'post_title' => 'Mes adhésions',
            'post_content' => '<!-- wp:wolf-membership/my-memberships /-->',
            'post_status' => 'publish',
            'post_type' => 'page',
        ]);

        update_option($name, $pageId, false);
    }

    public function down()
    {
    }
}
