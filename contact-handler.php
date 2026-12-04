<?php
/**
 * Bluebell Interiors — optional cPanel form handler.
 * ---------------------------------------------------------------------------
 * 1. Replace $recipient and $fromAddress with real addresses on your domain.
 * 2. In assets/js/data.js set: formEndpoint: "contact-handler.php"
 * 3. Upload this file to the same directory as contact.html.
 *
 * The endpoint accepts a JSON POST from the site form and returns JSON.
 * It uses PHP's mail() function; confirm that mail delivery is enabled by
 * your host. For higher-volume or deliverability-critical use, connect the
 * form to a transactional provider (Formspree, Basin, Postmark, etc.).
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$recipient = 'studio@bluebellinteriors.com';
$fromAddress = 'no-reply@your-domain.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    $data = $_POST;
}

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request body.']);
    exit;
}

// Honeypot: silently accept and discard obvious bot submissions.
if (!empty($data['companyWebsite'])) {
    echo json_encode(['ok' => true]);
    exit;
}

function clean_text($value, int $max): string
{
    $value = is_string($value) ? $value : '';
    $value = strip_tags($value);
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);
    $value = trim($value);
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

$name = clean_text($data['name'] ?? '', 120);
$email = clean_text($data['email'] ?? '', 180);
$phone = clean_text($data['phone'] ?? '', 40);
$projectType = clean_text($data['projectType'] ?? '', 80);
$budget = clean_text($data['budget'] ?? '', 80);
$message = clean_text($data['message'] ?? '', 4000);

$errors = [];

if (strlen($name) < 2) {
    $errors['name'] = 'Please provide your name.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please provide a valid email address.';
}
if (!preg_match('/^[+()\d\s-]{7,24}$/', $phone)) {
    $errors['phone'] = 'Please provide a valid phone number.';
}
if ($projectType === '') {
    $errors['projectType'] = 'Please choose a project type.';
}
if ($budget === '') {
    $errors['budget'] = 'Please choose a budget range.';
}
if (strlen($message) < 20) {
    $errors['message'] = 'Please add a little more detail about the project.';
}

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors], JSON_UNESCAPED_UNICODE);
    exit;
}

$subject = 'New project enquiry — ' . $name . ' / ' . $projectType;
$body = implode("\n", [
    'New enquiry from the Bluebell Interiors website.',
    '',
    'Name: ' . $name,
    'Email: ' . $email,
    'Phone: ' . $phone,
    'Project type: ' . $projectType,
    'Budget: ' . $budget,
    '',
    'Project description:',
    $message,
    '',
    'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC'
]);

$headers = [
    'From: Bluebell Interiors <' . $fromAddress . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion()
];

if (!mail($recipient, $subject, $body, implode("\r\n", $headers))) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'The mail server did not accept the message.']);
    exit;
}

echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
