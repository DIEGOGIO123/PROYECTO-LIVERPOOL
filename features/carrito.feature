Feature: Agregar al carrito
  Como usuario de Liverpool
  Quiero agregar productos al carrito
  Para poder comprarlos posteriormente

  Scenario: Agregar un producto desde la página de detalles
    Given que el usuario navega a la página principal de Liverpool
    And busca el término "vestido"
    When selecciona el primer producto de los resultados
    And hace clic en el botón "Agregar a la bolsa"
    Then debería ver una confirmación de que el producto fue agregado