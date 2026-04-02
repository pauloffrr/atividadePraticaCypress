// Importa os comandos customizados do arquivo commands.js
import './commands'

// Configuração para evitar que o teste falhe por erros internos da aplicação (opcional)
Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste por erros de script da página
  return false
})