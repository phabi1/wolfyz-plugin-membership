<?php

namespace Wolf\Memberships\UseCase;

use GuzzleHttp\Client;
use GuzzleHttp\Exception\ClientException;
use Wolf\Core\UseCase\UseCaseInterface;

/**
 * Payment page of a membership request, through the API (authorized by the
 * token of the request):
 *
 * - without payment_method: ['status', 'payment_methods', 'total_amount', ...]
 * - with payment_method: starts the payment, ['redirect_url' => ...]
 *
 * Errors: ['error' => 'not_found' | 'not_approved' | 'failed'].
 */
class PayUseCase implements UseCaseInterface
{
    public function __construct(private Client $client)
    {
    }

    public function execute(array $params = []): array
    {
        $path = '/membership/campaigns/' . (int) ($params['campaign_id'] ?? 0)
            . '/requests/' . (int) ($params['request_id'] ?? 0) . '/payment';
        $token = (string) ($params['token'] ?? '');

        try {
            if (empty($params['payment_method'])) {
                $res = $this->client->get($path, ['query' => ['token' => $token]]);
            } else {
                $res = $this->client->post($path, ['json' => [
                    'token' => $token,
                    'payment_method' => (string) $params['payment_method'],
                    'return_url' => (string) ($params['return_url'] ?? ''),
                ]]);
            }
        } catch (ClientException $e) {
            return ['error' => match ($e->getResponse()->getStatusCode()) {
                404 => 'not_found',
                409 => 'not_approved',
                default => 'failed',
            }];
        }

        return json_decode($res->getBody()->getContents(), true) ?: ['error' => 'failed'];
    }
}
