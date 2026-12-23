<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false]);
}

session_set_cookie_params([
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'samesite' => 'Strict'
]);
session_start();

if (trim((string) ($_POST['website'] ?? '')) !== '') {
    respond(200, ['success' => true]);
}

$cleanSingleLine = static function ($value): string {
    $value = preg_replace('/[\r\n\t]+/', ' ', trim((string) $value));
    return trim(preg_replace('/[\x00-\x1F\x7F]/', '', $value) ?? '');
};

$name = $cleanSingleLine($_POST['name'] ?? '');
$email = trim((string) ($_POST['email'] ?? ''));
$serviceCode = trim((string) ($_POST['service'] ?? ''));
$message = str_replace(["\r\n", "\r"], "\n", trim((string) ($_POST['message'] ?? '')));
$message = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $message) ?? '';
$services = [
    'gym' => 'Personal training in palestra',
    'home' => 'Personal training a domicilio',
    'outdoor' => 'Allenamento all\'aperto',
    'other' => 'Altro'
];

if (
    $name === '' || strlen($name) > 480 ||
    filter_var($email, FILTER_VALIDATE_EMAIL) === false || strlen($email) > 254 ||
    !isset($services[$serviceCode]) ||
    $message === '' || strlen($message) > 20000
) {
    respond(422, ['success' => false]);
}

$lastSentAt = (int) ($_SESSION['contact_form_last_sent'] ?? 0);
if (time() - $lastSentAt < 30) {
    respond(429, ['success' => false]);
}

$recipient = 'danilochiera@yahoo.com';
$sender = 'noreply@developex.it';
$subject = 'Nuova richiesta contatti - DevelopeX';
$body = implode("\n", [
    'Nome: ' . $name,
    'Email: ' . $email,
    'Servizio richiesto: ' . $services[$serviceCode],
    '',
    'Messaggio:',
    $message
]);
$headers = implode("\r\n", [
    'From: DevelopeX <' . $sender . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . PHP_VERSION
]);

if (!@mail($recipient, $subject, $body, $headers)) {
    respond(503, ['success' => false]);
}

$_SESSION['contact_form_last_sent'] = time();
respond(200, ['success' => true]);