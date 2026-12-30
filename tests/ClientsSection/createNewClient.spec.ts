import { test } from '../../fixtures/auth';
import { createClientTestData } from '../../fixtures/clientTestData';
import { ClientsPage } from '../../pages/clients';

test('Create a new client', async ({ authenticatedPage }) => {
    const clientsPage = new ClientsPage(authenticatedPage);
    const clientDetails = createClientTestData();

    await test.step('Click on the Clients section', async () => {
        await clientsPage.clickedClientSec();
    });

    await test.step('Click on New Client Button', async () => {
        await clientsPage.clickOnNewClientButton();
    });

    await test.step('Enter the details to create a client', async () => {
        await clientsPage.enterClientDetails(clientDetails);
        await clientsPage.checkedConsentConfirmed();
    });

    await test.step('Click on Create client button', async () => {
        await clientsPage.createClientButton();
    });

    await test.step('Verify the generated client data in the UI', async () => {
        await clientsPage.verifyClientDataMatchesUI(clientDetails);
    });

    await test.step('Return to the Clients page', async () => {
        await clientsPage.clickedClientSec();
    });

    await test.step('Search for the created client', async () => {
        await clientsPage.searchClientByName(clientDetails.fullName);
    });

    await test.step('Click on the delete icon for the created client', async () => {
        await clientsPage.clickOnDeleteClientIcon(clientDetails.fullName);
    });

    await test.step('Confirm the client deletion', async () => {
        await clientsPage.confirmDeleteClient();
    });

    await test.step('Verify the client record is deleted', async () => {
        await clientsPage.verifyClientDeleted(clientDetails.fullName);
    });
});
