Feature: Filtrado de productos
  Como usuario de Liverpool
  Quiero filtrar los resultados de búsqueda
  Para refinar mi elección de compra

  @TC-02 @filtrado
  Scenario: Filtrar por marca después de una búsqueda
    Given que el usuario navega a la página principal de Liverpool
    And busca el término "tenis"
    When aplica el filtro de marca "Nike"
    Then los resultados mostrados deberían ser de la marca "Nike"