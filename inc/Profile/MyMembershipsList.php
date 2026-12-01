<?php

namespace Wolf\Memberships\Profile;

use Wolf\Api\ClientFactory;
use Wolf\Api\CurrentUser;

/**
 * List of the membership requests of the signed-in user ("Mes adhésions"
 * block), read from the club API with the user's own access token (the API
 * only gives the requests made with their verified email).
 */
class MyMembershipsList
{
    private const STATUSES = [
        'pending' => 'En attente de validation',
        'approved' => 'Validée, en attente de paiement',
        'paid' => 'Adhésion confirmée',
        'rejected' => 'À compléter',
        'cancelled' => 'Annulée',
    ];

    public function render(): string
    {
        $token = CurrentUser::accessToken();
        $items = $token === null ? null : $this->fetch($token);

        ob_start();
        if ($token === null) {
            // Signed in without the club account, or its token expired
            echo '<p>' . esc_html__('Reconnectez-vous avec votre compte du club pour voir vos adhésions.', 'wolf-membership') . '</p>';
        } elseif ($items === null) {
            echo '<p>' . esc_html__('Impossible de charger vos adhésions pour le moment.', 'wolf-membership') . '</p>';
        } elseif ($items === []) {
            echo '<p>' . esc_html__('Aucune demande d\'adhésion avec votre adresse email.', 'wolf-membership') . '</p>';
        } else {
            echo '<ul class="wolf-membership-my-memberships-list">';
            foreach ($items as $item) {
                $this->renderItem(is_array($item) ? $item : []);
            }
            echo '</ul>';
        }

        return (string) ob_get_clean();
    }

    private function renderItem(array $item): void
    {
        $status = (string) ($item['status'] ?? '');
        $campaign = is_array($item['campaign'] ?? null) ? $item['campaign'] : [];
        $names = [];
        foreach ((array) ($item['participants'] ?? []) as $participant) {
            $name = trim(($participant['firstname'] ?? '') . ' ' . ($participant['lastname'] ?? ''));
            if ($name !== '') {
                $names[] = $name;
            }
        }
        ?>
        <li class="wolf-membership-my-memberships-item wolf-membership-my-memberships-item--<?php echo esc_attr($status); ?>">
            <strong><?php echo esc_html($campaign['title'] ?? __('Adhésion', 'wolf-membership')); ?></strong>
            — <span class="wolf-membership-my-memberships-status"><?php echo esc_html(self::STATUSES[$status] ?? $status); ?></span>
            <?php if ($names) : ?>
                <div class="wolf-membership-my-memberships-participants"><?php echo esc_html(implode(', ', $names)); ?></div>
            <?php endif; ?>
            <?php if (!empty($item['total_amount'])) : ?>
                <div class="wolf-membership-my-memberships-amount"><?php echo esc_html(number_format_i18n(((int) $item['total_amount']) / 100, 2) . ' €'); ?></div>
            <?php endif; ?>
            <?php if (!empty($item['payment_url'])) : ?>
                <a class="wp-element-button" href="<?php echo esc_url($item['payment_url']); ?>"><?php esc_html_e('Payer', 'wolf-membership'); ?></a>
            <?php elseif (!empty($item['edit_url'])) : ?>
                <a class="wp-element-button" href="<?php echo esc_url($item['edit_url']); ?>"><?php esc_html_e('Compléter ma demande', 'wolf-membership'); ?></a>
            <?php endif; ?>
        </li>
        <?php
    }

    /** @return array|null requests of the user, null when the API could not be read */
    private function fetch(string $token): ?array
    {
        try {
            $response = ClientFactory::createForUser($token)->get('/membership/me/requests');
        } catch (\Throwable) {
            return null;
        }

        $data = json_decode((string) $response->getBody(), true);

        return is_array($data['items'] ?? null) ? $data['items'] : [];
    }
}
