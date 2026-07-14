<?php

header('Content-Type: application/json; charset=utf-8');

try {

    $clientes = require __DIR__ . '/../data/clientes.php';
    $action = $_GET['action'] ?? null;

    switch ($action) {
        case 'list':

            response([
                'success' => true,
                'data' => $clientes,
                'total' => count($clientes)
            ]);

            break;

        default:

            response([
                'success' => false,
                'message' => 'Ação inválida'
            ], 400);

            break;
    }
} catch (Exception $e) {
    response([
        'success' => false,
        'message' => 'Erro interno ao processar dados'
    ], 500);
}

function response(array $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}