Preguntas (páginas 8 y 9)

1. ¿Qué ocurre en cada caso presentado con los operadores y por qué JS lo permite? 
	En JavaScript el operador "+" no solo suma números, también concatena cadenas. Esto es posible porque el lenguaje es de "tipado dinámico" y convierte automáticamente 	tipos cuando es necesario. Por ejemplo:  
		- 2 + 3 → 5 (suma numérica)  
		- "2" + 3 → "23" (concatenación, convierte 3 en string)  
		- true + 1 → 2 (convierte "true" en 1)  

	JS lo permite porque internamente aplica "coerción de tipos", adaptando el tipo de los valores para ejecutar la operación.


2. ¿El comportamiento de los flujos de control (if/else) es similar a otros lenguajes?
	Sí, la estructura de control "if/else" en JavaScript funciona de forma similar a lenguajes como C, Java o Python: evalúa una condición booleana y ejecuta un bloque de 	código si es verdadera, o un bloque alternativo si es falsa. La diferencia principal es que, al ser un lenguaje dinámico, JS considera como "falsy" valores como 0, 	"", null, undefined, y NaN, tratándolos como "false" en las condiciones.
