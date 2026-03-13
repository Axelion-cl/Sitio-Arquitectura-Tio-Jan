<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] == "OPTIONS") {
    http_response_code(200);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect JSON input
    $data = json_decode(file_get_contents("php://input"), true);

    // Set your email address here
    $to = "janhaas@haasarquitectos.com"; // REPLACE WITH CLIENT EMAIL

    $name = isset($data['name']) ? strip_tags(trim($data['name'])) : '';
    $email = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';
    $phone = isset($data['phone']) ? strip_tags(trim($data['phone'])) : '';
    $message = isset($data['message']) ? strip_tags(trim($data['message'])) : '';

    if (empty($name) || empty($message) || empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(array("message" => "Please complete the form and try again."));
        exit;
    }

    $subject = "Nuevo mensaje de sitio web: $name";

    $email_content = "Nombre: $name\n";
    $email_content .= "Email: $email\n\n";
    if (!empty($phone)) {
        $email_content .= "Teléfono: $phone\n\n";
    }
    $email_content .= "Mensaje:\n$message\n";

    // Hostinger and cpanel often block emails if the 'From' address does not 
    // match the domain it's being sent from due to DMARC/SPF policies.
    // So we send it FROM the server itself (using the known existing email), but set Reply-To as the customer.
    $email_headers = "From: $to\r\n";
    $email_headers .= "Reply-To: $email\r\n";
    $email_headers .= "MIME-Version: 1.0\r\n";
    $email_headers .= "Content-Type: text/plain; charset=utf-8\r\n";
    $email_headers .= "X-Mailer: PHP/" . phpversion();

    // 5th parameter -f sets the envelope sender. We use the same known email.
    if (mail($to, $subject, $email_content, $email_headers, "-f" . $to)) {
        http_response_code(200);
        echo json_encode(array("message" => "Thank You! Your message has been sent."));
    } else {
        http_response_code(500);
        echo json_encode(array("message" => "Oops! Something went wrong, and we couldn't send your message."));
    }
} else {
    http_response_code(403);
    echo json_encode(array("message" => "There was a problem with your submission, please try again."));
}
?>