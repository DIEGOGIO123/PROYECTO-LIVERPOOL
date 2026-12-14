Feature: Inicio de sesión
  Como usuario registrado
  Quiero iniciar sesión en Liverpool
  Para acceder a mi cuenta y realizar compras

  @TC-04 @login
  Scenario: Intento de login con credenciales inválidas
    Given que el usuario navega a la página principal de Liverpool
    When hace clic en el enlace de "Iniciar sesión"
    And ingresa el correo "test@invalido.com" y contraseña "123"
    And envía el formulario de login
    Then debería ver un mensaje de error indicando credenciales incorrectas