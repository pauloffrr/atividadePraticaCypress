class DashboardPage {
visit() {
cy.visit("/dashboard"); // Altere para a URL da sua página de dashboard
}
getWelcomeMessage() {
return cy.get(".welcome-message"); // Seletor da mensagem de boas-vindas
}
getSidebarMenuItem(itemText) {
return cy.contains(".sidebar-menu a", itemText); // Seletor de item do menu lateral por texto 

}
}
export default new DashboardPage();