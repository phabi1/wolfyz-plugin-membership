<?php

namespace Wolf\Memberships;

use Wolf\Core\Di\ContainerAwareInterface;
use Wolf\Core\Di\ContainerAwareTrait;
use Wolf\Core\Plugin;
use Wolf\Core\Rest\Routes;
use WP_Error;
use WP_REST_Request;

class Api implements ContainerAwareInterface
{
    use ContainerAwareTrait;

    /**
     * Rest routes helper
     * @var Routes
     */
    private $restRoutesHelper;

    public function setup()
    {
        add_action('rest_api_init', function () {
            $this->registerRegistrationRoutes();
        });
    }

    protected function getContainer()
    {
        if ($this->container === null) {
            $this->setContainer(Plugin::getContainer());
        }
        return $this->container;
    }

    protected function getController($controllerName)
    {
        return $this->getContainer()->get($controllerName);
    }

    protected function registerRegistrationRoutes()
    {
        $controller = $this->getController('wolf-memberships.controller.registration');
        register_rest_route('wolf-memberships/v1', 'campaigns/(?P<campaign_id>[\d]+)/registration', [
            'methods' => 'GET',
            'callback' => $this->guard([$controller, 'registrationAction']),
            'permission_callback' => '__return_true'
        ]);
        register_rest_route('wolf-memberships/v1', 'campaigns/(?P<campaign_id>[\d]+)/registration/calculate-total', [
            'methods' => 'POST',
            'callback' => $this->guard([$controller, 'calculateTotalAction']),
            'permission_callback' => '__return_true'
        ]);
        register_rest_route('wolf-memberships/v1', 'campaigns/(?P<campaign_id>[\d]+)/register', [
            'methods' => 'POST',
            'callback' => $this->guard([$controller, 'registerAction']),
            'permission_callback' => '__return_true'
        ]);
        register_rest_route('wolf-memberships/v1', 'campaigns/(?P<campaign_id>[\d]+)/upload-file', [
            'methods' => 'POST',
            'callback' => $this->guard([$controller, 'uploadFileAction']),
            'permission_callback' => '__return_true'
        ]);
        register_rest_route('wolf-memberships/v1', 'campaigns/(?P<campaign_id>[\d]+)/upload-file', [
            'methods' => 'DELETE',
            'callback' => $this->guard([$controller, 'removeFileAction']),
            'permission_callback' => '__return_true'
        ]);
        register_rest_route('wolf-memberships/v1', 'campaigns/(?P<campaign_id>[\d]+)/upload-file', [
            'methods' => 'GET',
            'callback' => $this->guard([$controller, 'previewFileAction']),
            'permission_callback' => '__return_true'
        ]);
    }

    /**
     * Turns any exception of a route (mostly the API answering an error) into a
     * clean REST error: uncaught, PHP printed a fatal error with the stack trace
     * and the server paths. API 4xx answers keep their status and message; the
     * rest is logged and answered as a generic 502.
     */
    private function guard(callable $action): callable
    {
        return function (WP_REST_Request $request) use ($action) {
            try {
                return $action($request);
            } catch (\Throwable $e) {
                return $this->toRestError($e, $request);
            }
        };
    }

    private function toRestError(\Throwable $e, WP_REST_Request $request): WP_Error
    {
        if ($e instanceof \InvalidArgumentException) {
            return new WP_Error('wolf_memberships_invalid_request', $e->getMessage(), ['status' => 400]);
        }

        $response = $e instanceof \GuzzleHttp\Exception\RequestException ? $e->getResponse() : null;
        $status = $response !== null ? $response->getStatusCode() : 0;

        if ($status >= 400 && $status < 500) {
            $body = json_decode((string) $response->getBody(), true);
            $message = is_array($body) && is_string($body['message'] ?? null) && $body['message'] !== ''
                ? $body['message']
                : 'La requête a été refusée.';

            return new WP_Error('wolf_memberships_api_error', $message, ['status' => $status]);
        }

        error_log(sprintf('[wolf-membership] %s %s: %s', $request->get_method(), $request->get_route(), $e->getMessage()));

        return new WP_Error(
            'wolf_memberships_unavailable',
            'Le service des adhésions est momentanément indisponible. Merci de réessayer plus tard.',
            ['status' => 502]
        );
    }
}