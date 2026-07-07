import { HomeAction } from '../actions/home.action';
import { LoginAction } from '../actions/login.action';

describe('Home Page', () => {
    const homeAction = new HomeAction();
    const loginAction = new LoginAction();

    it('verify homepage, scroll down/up, filter and logout', async () => {
        // Login
        await loginAction.login('standard_user', 'secret_sauce');

        await homeAction.verifyHomePage();

        await homeAction.scroll('down');
        await homeAction.scroll('up');

        await homeAction.tapModalSelectorButton();
        await homeAction.tapCloseFilterButton();

        await homeAction.tapBurgerMenuButton();
        await homeAction.tapLogoutButton();
    });
});