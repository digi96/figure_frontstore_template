import 'focus-within-polyfill';

import './global/jquery-migrate';
import './common/select-option-plugin';
import PageManager from './page-manager';
import quickSearch from './global/quick-search';
import currencySelector from './global/currency-selector';
import mobileMenuToggle from './global/mobile-menu-toggle';
import menu from './global/menu';
import foundation from './global/foundation';
import quickView from './global/quick-view';
import cartPreview from './global/cart-preview';
import privacyCookieNotification from './global/cookieNotification';
import adminBar from './global/adminBar';
import carousel from './common/carousel';
import loadingProgressBar from './global/loading-progress-bar';
import svgInjector from './global/svg-injector';
import rootsLoaded from './roots/global';
import swal from './global/sweet-alert';
import utils from '@bigcommerce/stencil-utils';

function cartPopupFunc() {
    $(document).on("click", ".cart-preview-list-item-remove", function(event){
        event.preventDefault();
        const string = "Are you sure you want to delete this item?"
        swal.fire({
            text: string,
            icon: 'warning',
            showCancelButton: true,
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.value) {
                // remove item from cart
                window.location.href = $(this).attr("href");
            }
        });
    });

    $(document).on("click", ".cart-preview-list-item-edit", function(event){
        event.preventDefault();
        console.log($(this));
        const string = $(this).attr("data-question");
        const itemId = $(this).attr("data-product-id");
        swal.fire({
            text: string,
            icon: 'warning',
            showCancelButton: true,
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.value) {
                 utils.api.cart.itemRemove(itemId, (err, response) => {
                    if (response.data.status === 'succeed') {
                        window.location.href = $(this).attr("data-modal");
                    } else {
                        swal.fire({
                            text: response.data.errors.join('\n'),
                            icon: 'error',
                        });
                    }
                });
            }
        });
    });
}

export default class Global extends PageManager {
    onReady() {
        const {
            channelId, cartId, productId, categoryId, secureBaseUrl, maintenanceModeSettings, adminBarLanguage,
        } = this.context;
        cartPreview(secureBaseUrl, cartId);
        quickSearch();
        currencySelector(cartId);
        foundation($(document));
        quickView(this.context);
        carousel(this.context);
        menu();
        mobileMenuToggle();
        privacyCookieNotification();
        adminBar(secureBaseUrl, channelId, maintenanceModeSettings, JSON.parse(adminBarLanguage), productId, categoryId);
        loadingProgressBar();
        svgInjector();
        
        rootsLoaded();

        cartPopupFunc();
    }
}
