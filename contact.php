<?php
header('Content-Type: text/plain; charset=UTF-8');
function stopWith($code, $text) {
    http_response_code($code);
    exit($text);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') stopWith(405, 'Méthode refusée.');
foreach (['nom'=>100, 'mail'=>254, 'message'=>4000] as $key=>$limit) {
    $value = $_POST[$key] ?? null;
    if (!is_string($value) || trim($value)==='' || strlen($value)>4*$limit ||
        !preg_match('//u', $value) || strpos($value, chr(0))!==false) {
        stopWith(400, 'Champ invalide.');
    }
    $fields[$key]=trim($value);
}
$email=$fields['mail'];
if (preg_match('/[\r\n]/', $email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    stopWith(400, 'Adresse e-mail invalide.');
}
$body=$fields['nom']."\n".$email."\n\n".$fields['message'];
$headers="Content-Type: text/plain; charset=UTF-8\r\nReply-To: ".$email;
if (!function_exists('mail') || !@mail('stevenchauvets@gmail.com','Contact - Globe Trotter',$body,$headers)) {
    stopWith(503, 'Envoi impossible.');
}
echo 'Message accepté pour envoi.';
