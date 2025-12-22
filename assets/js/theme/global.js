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
import { syncFeeGlobally } from '../custom/fee-guard';

function cartPopupFunc() {
  $(document).on('click', '.cart-preview-list-item-remove', function (event) {
    event.preventDefault();
    const string = 'Are you sure you want to delete this item?';
    swal
      .fire({
        text: string,
        icon: 'warning',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
      })
      .then((result) => {
        if (result.value) {
          // remove item from cart
          window.location.href = $(this).attr('href');
        }
      });
  });

  $(document).on('click', '.cart-preview-list-item-edit', function (event) {
    event.preventDefault();
    console.log($(this));
    const string = $(this).attr('data-question');
    const itemId = $(this).attr('data-product-id');
    swal
      .fire({
        text: string,
        icon: 'warning',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
      })
      .then((result) => {
        if (result.value) {
          utils.api.cart.itemRemove(itemId, (err, response) => {
            if (response.data.status === 'succeed') {
              window.location.href = $(this).attr('data-modal');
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
      channelId,
      cartId,
      productId,
      categoryId,
      secureBaseUrl,
      maintenanceModeSettings,
      adminBarLanguage,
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
    adminBar(
      secureBaseUrl,
      channelId,
      maintenanceModeSettings,
      JSON.parse(adminBarLanguage),
      productId,
      categoryId
    );
    loadingProgressBar();
    svgInjector();

    rootsLoaded();

    cartPopupFunc();

    // Debug: Always log to verify global.js is running
    console.log('[FeeGuard] Global.js onReady executing, cartId:', cartId);

    // Ensure fee integrity on every page load
    // This ensures the customization fee is in cart before checkout
    // ALWAYS set up interceptors, even if cartId is undefined (cart may be created later)
    console.log('[FeeGuard] Setting up checkout interceptors...');

    syncFeeGlobally().then((modified) => {
      if (modified) {
        // Trigger cart quantity update if fee was added/modified
        $('body').trigger('cart-quantity-update');
      }
    });

    // Use capturing phase to intercept checkout clicks BEFORE other handlers
    // This is critical because other scripts may navigate before our handler runs
    document.addEventListener(
      'click',
      function (event) {
        // Find if the click was on or inside a link
        const link = event.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href) return;

        // Check if this is a checkout link
        if (!href.includes('checkout') && !href.includes('/checkout')) {
          return;
        }

        console.log(
          '[FeeGuard] Checkout link intercepted (capture phase):',
          href
        );

        // Prevent the default navigation and stop propagation
        event.preventDefault();
        event.stopPropagation();

        // Show loading state
        link.classList.add('is-loading');
        link.style.pointerEvents = 'none';

        // Sync fee then navigate
        console.log('[FeeGuard] Syncing fee before checkout...');
        syncFeeGlobally()
          .then((modified) => {
            console.log('[FeeGuard] Fee sync completed, modified:', modified);
          })
          .catch((error) => {
            console.error('[FeeGuard] Error syncing fee:', error);
          })
          .finally(() => {
            console.log('[FeeGuard] Navigating to checkout:', href);
            window.location.href = href;
          });
      },
      true // Use capturing phase - runs BEFORE bubbling handlers
    );

    // Also intercept form submissions to checkout
    document.addEventListener(
      'submit',
      function (event) {
        const form = event.target;
        const action = form.getAttribute('action') || '';

        if (!action.includes('checkout') && !action.includes('/checkout')) {
          return;
        }

        console.log('[FeeGuard] Checkout form intercepted:', action);
        event.preventDefault();

        syncFeeGlobally()
          .then((modified) => {
            console.log(
              '[FeeGuard] Fee sync completed before form submit, modified:',
              modified
            );
          })
          .catch((error) => {
            console.error('[FeeGuard] Error syncing fee:', error);
          })
          .finally(() => {
            console.log('[FeeGuard] Submitting form to checkout');
            form.submit();
          });
      },
      true
    );
  }
}
