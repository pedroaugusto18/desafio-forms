<?php

// Verifica se a requisição foi feita usando o método POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Coleta e limpa os dados do formulário para segurança
    $firstName = htmlspecialchars(trim($_POST['first-name']));
    $lastName = htmlspecialchars(trim($_POST['last-name']));
    $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
    $queryType = htmlspecialchars(trim($_POST['query-type']));
    $message = htmlspecialchars(trim($_POST['message']));
    
    // Validação do servidor
    $errors = [];
    if (empty($firstName)) {
        $errors[] = "O primeiro nome é obrigatório.";
    }
    if (empty($lastName)) {
        $errors[] = "O último nome é obrigatório.";
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "O e-mail não é válido.";
    }
    if (empty($message)) {
        $errors[] = "A mensagem é obrigatória.";
    }
    
    // Processamento do Formulário
    if (empty($errors)) {
        // Se não houver erros, os dados estão prontos para serem usados.
        echo "<h1>Formulário Recebido com Sucesso!</h1>";
        echo "<p><b>Primeiro Nome:</b> " . $firstName . "</p>";
        echo "<p><b>Último Nome:</b> " . $lastName . "</p>";
        echo "<p><b>E-mail:</b> " . $email . "</p>";
        echo "<p><b>Tipo de Consulta:</b> " . $queryType . "</p>";
        echo "<p><b>Mensagem:</b> " . $message . "</p>";
    } else {
        // Se houver erros, exibe as mensagens de erro
        echo "<h1>Erro no Formulário</h1>";
        echo "<ul>";
        foreach ($errors as $error) {
            echo "<li>" . $error . "</li>";
        }
        echo "</ul>";
    }

} else {
    // Se a requisição não for POST, redireciona o usuário para o formulário.
    header("Location: index.html");
    exit();
}

?> 