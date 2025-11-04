import 'foundation-sites/js/foundation/foundation';
import 'foundation-sites/js/foundation/foundation.dropdown';
import utils from '@bigcommerce/stencil-utils';

export const CartPreviewEvents = {
    close: 'closed.fndtn.dropdown',
    open: 'opened.fndtn.dropdown',
};

function miniCartListen(secureBaseUrl, cartId) {
    // For Quantity update through increment/ decrement buttons start.
    $(document).on('click', '.previewCart .form-increment button', function(event) {
        event.stopImmediatePropagation();
        ////console.log("clicked");
        var _this = $(this),
            qtyInput = _this.parent('.form-increment').find('.form-input--incrementTotal'),
            curQty = parseFloat(qtyInput.val()),
            qtyMax = qtyInput.attr('data-quantity-max'),
            qtyMin = qtyInput.attr('data-quantity-min') > 0 ? qtyInput.attr('data-quantity-min') : 1,
            action = _this.attr('data-action'),
            productID = qtyInput.attr('data-cart-itemid'),
            newQty;

        switch (action) {
            case 'dec':
                newQty = ((curQty - 1) < qtyMin) ? qtyMin : curQty - 1;
                break;

            case 'inc':
                if (qtyMax > 0) {
                    newQty = ((curQty + 1) > qtyMax) ? qtyMax : curQty + 1;
                } else {
                    newQty = curQty + 1;
                }

                break;
        }

        ////console.log(productID, newQty);

        minicartUpdateItem(productID, newQty, secureBaseUrl, cartId);
        return false;
    });
    // For Quantity update through increment/ decrement buttons end.

    // For Quantity update through changing input box start.
    $(document).on('change','.previewCart .form-increment .form-input--incrementTotal', function() {
        ////console.log("change");
        var _this = $(this),
            qtyInput = _this,
            curQty = parseFloat(qtyInput.val()),
            qtyMax = qtyInput.attr('data-quantity-max'),
            qtyMin = qtyInput.attr('data-quantity-min') > 0 ? qtyInput.attr('data-quantity-min') : 1,
            productID = qtyInput.attr('data-cart-itemid'),
            newQty;

        if(qtyMax == '') {
            qtyMax = curQty;
        }

        if (curQty > 0 && curQty <= qtyMax) {
            newQty = curQty;
        } else if (curQty <= 0) {
            newQty = qtyMin;
        } else if (curQty > qtyMax) {
            newQty = qtyMax;
        }

        ////console.log(curQty, qtyMax,qtyMin , productID );

        ////console.log(productID, newQty);

        minicartUpdateItem(productID, newQty, secureBaseUrl, cartId);
        return false;
    });
    // For Quantity update through changing input box end.

    // For Remove product start.
    $(document).on('click', '.previewCart .item-remove', function(event) {
        var _this = $(this),
            productID = _this.attr('data-cart-itemid');

        minicartUpdateItem(productID, 0, secureBaseUrl, cartId);

        return false;

    });
    // For Remove product end.    
};


function minicartUpdateItem(id, qty, secureBaseUrl, cartId) {
    var id_code = id;
    var qty_code = qty;
    utils.api.cart.itemUpdate(id, qty, (err, response) => {
        const options = {
            template: 'common/cart-preview',
        };
        const loadingClass = 'is-loading';
        const $cart = $('[data-cart-preview]');
        const $cartDropdown = $('#cart-preview-dropdown');
        const $cartLoading = $('<div class="previewCart-overlay"></div><div class="previewCart"><div class="loadingOverlay" style="display: block;"></div></div>');

        $cartDropdown
            .addClass(loadingClass)
            .html($cartLoading);
        $cartLoading
            .show();

        $cartDropdown.addClass("open-cart");
        $(".header .navUser").addClass("open-cart");
        $("body").addClass("open-cart");

        utils.api.cart.getContent(options, (err, response) => {
            ////console.log(response);

            $cartDropdown
                .removeClass(loadingClass)
                .html(response);
            $cartLoading
                .hide();
            $(".previewCartWrapper").css({ "right": 0 });
            cartQtyUpdate(secureBaseUrl, cartId);
        });

        
    });
};

function cartQtyUpdate(secureBaseUrl, cartId) {
    const $body = $('body');

    let quantity = 0;

    if(cartId == null) {
        //console.log("cart null");

        let quantityVal = Number($(".previewCart [data-cart-quantity]").attr("data-cart-quantity"));
        Number(localStorage.setItem('cart-quantity', quantityVal));

        // Get existing quantity from localStorage if found
        if (utils.tools.storage.localStorageAvailable()) {
            if (localStorage.getItem('cart-quantity')) {
                quantity = Number(localStorage.getItem('cart-quantity'));
                $body.trigger('cart-quantity-update', quantity);
            }
        }

        // Get updated cart quantity from the Cart API
        const cartQtyPromise = new Promise((resolve, reject) => {
            utils.api.cart.getCartQuantity({ baseUrl: secureBaseUrl, cartId }, (err, qty) => {
                if (err) {
                    // If this appears to be a 404 for the cart ID, set cart quantity to 0
                    if (err === 'Not Found') {
                        resolve(0);
                    } else {
                        reject(err);
                    }
                }
                resolve(qty);
            });
        });

        // If the Cart API gives us a different quantity number, update it
        cartQtyPromise.then(qty => {
            quantity = qty;
            $body.trigger('cart-quantity-update', quantity);
        });
    }

    if (cartId) {
        // Get existing quantity from localStorage if found
        if (utils.tools.storage.localStorageAvailable()) {
            if (localStorage.getItem('cart-quantity')) {
                quantity = Number(localStorage.getItem('cart-quantity'));
                $body.trigger('cart-quantity-update', quantity);
            }
        }

        // Get updated cart quantity from the Cart API
        const cartQtyPromise = new Promise((resolve, reject) => {
            utils.api.cart.getCartQuantity({ baseUrl: secureBaseUrl, cartId }, (err, qty) => {
                if (err) {
                    // If this appears to be a 404 for the cart ID, set cart quantity to 0
                    if (err === 'Not Found') {
                        resolve(0);
                    } else {
                        reject(err);
                    }
                }
                resolve(qty);
            });
        });

        // If the Cart API gives us a different quantity number, update it
        cartQtyPromise.then(qty => {
            quantity = qty;
            $body.trigger('cart-quantity-update', quantity);
        });
    } else {
        $body.trigger('cart-quantity-update', quantity);
    }
}

export default function (secureBaseUrl, cartId) {
    const loadingClass = 'is-loading';
    const $cart = $('[data-cart-preview]');
    const $cartDropdown = $('#cart-preview-dropdown');
    const $cartLoading = $('<div class="previewCart-overlay"></div><div class="previewCart"><div class="loadingOverlay" style="display: block;"></div></div>');

    const $body = $('body');

    if (window.ApplePaySession) {
        $cartDropdown.addClass('apple-pay-supported');
    }

    $body.on('cart-quantity-update', (event, quantity) => {
//         $cart.attr('aria-label', (_, prevValue) => prevValue.replace(/\d+/, quantity));

        if (!quantity) {
            $cart.addClass('navUser-item--cart__hidden-s');
        } else {
            $cart.removeClass('navUser-item--cart__hidden-s');
        }

        $('.cart-quantity')
            .text(quantity)
            .toggleClass('countPill--positive', quantity > 0);
        if (utils.tools.storage.localStorageAvailable()) {
            localStorage.setItem('cart-quantity', quantity);
        }
    });

    $cart.on('click', event => {
        const options = {
            template: 'common/cart-preview',
        };

        // Redirect to full cart page
        //
        // https://developer.mozilla.org/en-US/docs/Browser_detection_using_the_user_agent
        // In summary, we recommend looking for the string 'Mobi' anywhere in the User Agent to detect a mobile device.
        // if (/Mobi/i.test(navigator.userAgent)) {
        //     return event.stopPropagation();
        // }

        event.preventDefault();

        $cartDropdown
            .addClass(loadingClass)
            .html($cartLoading);
        $cartLoading
            .show();

        $cartDropdown.addClass("open-cart");
        $(".header .navUser").addClass("open-cart");
        $("body").addClass("open-cart");

        utils.api.cart.getContent(options, (err, response) => {
            $cartDropdown
                .removeClass(loadingClass)
                .html(response);
            $cartLoading
                .hide();
        });
    });

    let quantity = 0;

    if (cartId) {
        // Get existing quantity from localStorage if found
        if (utils.tools.storage.localStorageAvailable()) {
            if (localStorage.getItem('cart-quantity')) {
                quantity = Number(localStorage.getItem('cart-quantity'));
                $body.trigger('cart-quantity-update', quantity);
            }
        }

        // Get updated cart quantity from the Cart API
        const cartQtyPromise = new Promise((resolve, reject) => {
            utils.api.cart.getCartQuantity({ baseUrl: secureBaseUrl, cartId }, (err, qty) => {
                if (err) {
                    // If this appears to be a 404 for the cart ID, set cart quantity to 0
                    if (err === 'Not Found') {
                        resolve(0);
                    } else {
                        reject(err);
                    }
                }
                resolve(qty);
            });
        });

        // If the Cart API gives us a different quantity number, update it
        cartQtyPromise.then(qty => {
            quantity = qty;
            $body.trigger('cart-quantity-update', quantity);
        });
    } else {
        $body.trigger('cart-quantity-update', quantity);
    }

    $(document).on("click",".previewCartAction--close, .previewCart-overlay", function(e){
        if($cartDropdown.hasClass("open-cart")) {
            $cartDropdown.removeClass("open-cart is-open f-open-dropdown");
            $(".header .navUser").removeClass("open-cart");
            $("body").removeClass("open-cart");
            $cart.removeClass("is-open");
            // $(".previewCartWrapper").animate({ "right": "-420px", "display" : "none" }, "200");
            // setTimeout(function(){
            //     $(".previewCartWrapper").css({ "right": "-420px", "display" : "none" });
            // }, 300);
            cartQtyUpdate(secureBaseUrl, cartId)
        }
    });

    miniCartListen(secureBaseUrl, cartId);
}
