<?php


namespace Wolf\Memberships\Controller;

use Wolf\Core\Mvc\Controller\AbstractController;
use WP_REST_Request;

class RegistrationController extends AbstractController
{
    public function registrationAction(WP_REST_Request $request)
    {

        $useCaseBus = $this->getService('wolf.use_case_bus');

        $res = $useCaseBus->execute('wolf-memberships.get_registration_for_campaign', [
            'campaign_id' => $request->get_param('campaign_id'),
            'request_id' => $request->get_param('request_id'),
            'token' => $request->get_param('token')
        ]);

        return $res;
    }

    public function calculateTotalAction(WP_REST_Request $request)
    {
        $useCaseBus = $this->getService('wolf.use_case_bus');
        $payload = $request->get_json_params() ?: [];

        $participants = $payload['participants'] ?? [];
        $campaignId = $request->get_param('campaign_id');
        $discount = $payload['discount'] ?? 0;

        $total = $useCaseBus->execute('wolf-memberships.calculate_registration_total', [
            'campaign_id' => $campaignId,
            'participants' => $participants,
            'discount_amount' => $discount,
        ]);

        return [
            'success' => true,
            'total_amount' => $total['total_amount'] ?? 0,
            'currency' => $total['currency'] ?? 'EUR',
            'pricing_breakdown' => $total['items'] ?? [],
        ];
    }

    public function registerAction(WP_REST_Request $request)
    {
        $campaignId = $request->get_param('campaign_id');
        $payload = $request->get_json_params() ?: [];

        if (!$campaignId) {
            return [
                'success' => false,
                'message' => 'Missing campaign_id parameter.'
            ];
        }

        $useCaseBus = $this->getService('wolf.use_case_bus');

        $requestId = $payload['request_id'] ?? null;
        $token = $payload['token'] ?? null;

        if ($requestId) {
            $useCaseBus->execute('wolf-memberships.update_request', [
                'campaign_id' => $campaignId,
                'request_id' => $requestId,
                'token' => $token,
                'contact' => [
                    'firstname' => $payload['data']['contact']['firstname'] ?? null,
                    'lastname' => $payload['data']['contact']['lastname'] ?? null,
                    'email' => $payload['data']['contact']['email'] ?? null,
                    'phone' => $payload['data']['contact']['phone'] ?? null,
                ],
                'data' => $payload['data'] ?? [],
            ]);
        } else {
            $useCaseBus->execute('wolf-memberships.register_to_campaign', [
                'campaign_id' => $campaignId,
                'contact' => [
                    'firstname' => $payload['data']['contact']['firstname'] ?? null,
                    'lastname' => $payload['data']['contact']['lastname'] ?? null,
                    'email' => $payload['data']['contact']['email'] ?? null,
                    'phone' => $payload['data']['contact']['phone'] ?? null,
                ],
                'data' => $payload['data'] ?? [],
            ]);
        }

        return [
            'success' => true,
        ];
    }

    public function uploadFileAction(WP_REST_Request $request)
    {
        $payload = $request->get_json_params() ?: [];
        $file = $request->get_json_params()['file'] ?? null;
        $mimeType = $payload['mime_type'] ?? null;
        // Stored as <campaign id>/<type>/<random>-<name> on the files service;
        // both or neither (a form not rebuilt yet sends no type)
        $type = is_string($payload['type'] ?? null) ? $payload['type'] : null;
        $campaignId = $type !== null ? $request->get_param('campaign_id') : null;

        if (!$file) {
            return [
                'success' => false,
                'message' => 'No file provided.'
            ];
        }

        $api = $this->getService('wolf-api.client');
        $response = $api->post('/membership/file/upload', [
            'body' => json_encode(array_filter([
                'file' => $file,
                'mime_type' => $mimeType,
                'campaign_id' => $campaignId !== null ? (int) $campaignId : null,
                'type' => $type,
            ], fn ($value) => $value !== null)),
            'headers' => [
                'Content-Type' => 'application/json',
            ],
        ]);
        $json = json_decode($response->getBody()->getContents(), true);

        return $json;
    }

    public function removeFileAction(WP_REST_Request $request)
    {
        $payload = $request->get_json_params() ?: [];
        $file = $request->get_json_params()['file'] ?? null;

        if (!$file) {
            return [
                'success' => false,
                'message' => 'No file provided.'
            ];
        }

        $api = $this->getService('wolf-api.client');
        $response = $api->post('/membership/file/remove', [
            'body' => json_encode(['file' => $file]),
            'headers' => [
                'Content-Type' => 'application/json',
            ],
        ]);
        $json = json_decode($response->getBody()->getContents(), true);

        return $json;
    }

    public function previewFileAction(WP_REST_Request $request)
    {
        $file = $request->get_query_params()['file'] ?? null;

        if (!$file) {
            return [
                'success' => false,
                'message' => 'No file provided.'
            ];
        }

        $api = $this->getService('wolf-api.client');
        $response = $api->post('/membership/file/download', [
            'body' => json_encode(['file' => $file]),
            'headers' => [
                'Content-Type' => 'application/json',
            ],
        ]);
        $json = json_decode($response->getBody()->getContents(), true);

        return $json;
    }
}