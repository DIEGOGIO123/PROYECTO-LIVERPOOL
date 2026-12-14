Feature: Búsqueda de productos
  Como usuario de Liverpool
  Quiero buscar productos por nombre
  Para encontrar artículos de mi interés

  @TC-01 @busqueda
  Scenario: Búsqueda exitosa de un producto
    Given que el usuario navega a la página principal de Liverpool
    When busca el término "playera"
    Then debería ver resultados de búsqueda que contengan "playera"