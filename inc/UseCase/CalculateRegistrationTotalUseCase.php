<?php

namespace Wolf\Memberships\UseCase;

use GuzzleHttp\Client;
use Wolf\Core\UseCase\UseCaseInterface;

/**
 * Total of a registration, computed by the API (campaign prices and
 * licenses).
 */
class CalculateRegistrationTotalUseCase implements UseCaseInterface
{
    public function __construct(private Client $client)
    {
    }

    public function execute(array $params = []): array
    {
        $campaignId = $params['campaign_id'] ?? null;
        if (!$campaignId) {
            throw new \InvalidArgumentException('Campaign ID is required.');
        }

        $res = $this->client->post('/membership/campaigns/' . (int) $campaignId . '/registration/calculate-total', [
            'json' => [
                'participants' => array_values((array) ($params['participants'] ?? [])),
                'discount' => (int) ($params['discount_amount'] ?? 0),
            ],
        ]);
        $total = json_decode($res->getBody()->getContents(), true) ?: [];

        return [
            'items' => $total['pricing_breakdown'] ?? [],
            'total_amount' => (int) ($total['total_amount'] ?? 0),
            'currency' => $total['currency'] ?? 'EUR',
        ];
    }
}
