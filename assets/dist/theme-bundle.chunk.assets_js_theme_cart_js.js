"use strict";
(self["webpackChunkRoots"] = self["webpackChunkRoots"] || []).push([["assets_js_theme_cart_js"],{

/***/ "./assets/js/custom/fee-guard.js"
/*!***************************************!*\
  !*** ./assets/js/custom/fee-guard.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ initFeeGuard),
/* harmony export */   ensureFeeIntegrity: () => (/* binding */ ensureFeeIntegrity),
/* harmony export */   feeExists: () => (/* binding */ feeExists),
/* harmony export */   getActiveCart: () => (/* binding */ getActiveCart),
/* harmony export */   getAllLineItems: () => (/* binding */ getAllLineItems),
/* harmony export */   lockFeeUI: () => (/* binding */ lockFeeUI),
/* harmony export */   needsFee: () => (/* binding */ needsFee)
/* harmony export */ });
/* harmony import */ var _theme_global_sweet_alert__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../theme/global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var MAIN_PRODUCT_ID = 107;
var FEE_PRODUCT_ID = 114;
var CUSTOMIZATION_OPTION_NAMES = ['text', 'backText'];
var CART_ENDPOINT = '/api/storefront/carts?include=lineItems.physicalItems.options,lineItems.digitalItems.options';
var DEFAULT_FEE_NOTE = 'Customization fee (auto-added)';
var FEE_NOTE_CLASS = 'fee-guard-note';
var REMOVAL_MESSAGE = 'Customization fee cannot be removed directly. Remove the main item to remove customization.';
var MUTATION_DEBOUNCE_MS = 250;
var feeLineItemIds = new Set();

/**
 * Fetches the active storefront cart with options expanded.
 * @returns {Promise<Object|null>}
 */
function getActiveCart() {
  return _getActiveCart.apply(this, arguments);
}

/**
 * Normalizes physical and digital line items into a single list.
 * @param {Object|null} cart
 * @returns {Array}
 */
function _getActiveCart() {
  _getActiveCart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var response, carts;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return fetch(CART_ENDPOINT, {
            credentials: 'same-origin',
            headers: {
              Accept: 'application/json'
            }
          });
        case 1:
          response = _context5.v;
          if (response.ok) {
            _context5.n = 2;
            break;
          }
          throw new Error('Unable to load cart data.');
        case 2:
          _context5.n = 3;
          return response.json();
        case 3:
          carts = _context5.v;
          return _context5.a(2, Array.isArray(carts) && carts.length ? carts[0] : null);
      }
    }, _callee5);
  }));
  return _getActiveCart.apply(this, arguments);
}
function getAllLineItems(cart) {
  if (!cart || !cart.lineItems) {
    return [];
  }
  var _cart$lineItems = cart.lineItems,
    _cart$lineItems$physi = _cart$lineItems.physicalItems,
    physicalItems = _cart$lineItems$physi === void 0 ? [] : _cart$lineItems$physi,
    _cart$lineItems$digit = _cart$lineItems.digitalItems,
    digitalItems = _cart$lineItems$digit === void 0 ? [] : _cart$lineItems$digit;
  return [].concat(physicalItems, digitalItems);
}

/**
 * Determines if any main product line item has populated customization options.
 * @param {Object|null} cart
 * @returns {boolean}
 */
function needsFee(cart) {
  return getAllLineItems(cart).some(function (item) {
    if (item.productId !== MAIN_PRODUCT_ID || !Array.isArray(item.options)) {
      return false;
    }
    return item.options.some(function (option) {
      if (!option || !option.name) {
        return false;
      }
      if (!CUSTOMIZATION_OPTION_NAMES.includes(option.name)) {
        return false;
      }
      var value = typeof option.value === 'string' ? option.value.trim() : '';
      return value.length > 0;
    });
  });
}

/**
 * True when any fee product line item exists.
 * @param {Object|null} cart
 * @returns {boolean}
 */
function feeExists(cart) {
  return getAllLineItems(cart).some(function (item) {
    return item.productId === FEE_PRODUCT_ID;
  });
}

/**
 * Locks the fee UI: hides remove button, disables qty, adds helper note.
 * @param {Object|null} cart
 * @param {HTMLElement|null} container
 * @param {string} feeNote
 */
function lockFeeUI(cart, container, feeNote) {
  if (feeNote === void 0) {
    feeNote = DEFAULT_FEE_NOTE;
  }
  feeLineItemIds.clear();
  if (!cart || !container) {
    return;
  }
  var feeItems = getAllLineItems(cart).filter(function (item) {
    return item.productId === FEE_PRODUCT_ID;
  });
  feeItems.forEach(function (item) {
    var lineItemId = String(item.id);
    feeLineItemIds.add(lineItemId);
    var qtyInput = container.querySelector("#qty-" + lineItemId);
    var row = null;
    if (qtyInput) {
      row = qtyInput.closest('[data-item-row]');
    } else {
      var fallbackNode = container.querySelector("[data-cart-itemid='" + lineItemId + "']");
      row = fallbackNode ? fallbackNode.closest('[data-item-row]') : null;
    }
    var removeButton = container.querySelector(".cart-remove[data-cart-itemid='" + lineItemId + "']");
    var updaterButtons = container.querySelectorAll("[data-cart-update][data-cart-itemid='" + lineItemId + "']");
    if (qtyInput) {
      qtyInput.value = item.quantity;
      qtyInput.setAttribute('disabled', 'disabled');
      qtyInput.classList.add('is-disabled');
    }
    updaterButtons.forEach(function (button) {
      button.setAttribute('disabled', 'disabled');
      button.classList.add('is-disabled');
    });
    if (removeButton) {
      removeButton.style.display = 'none';
      removeButton.setAttribute('aria-hidden', 'true');
    }
    if (row) {
      row.setAttribute('data-fee-item', 'true');
      var noteHost = row.querySelector('.cart-item-title');
      if (noteHost) {
        var note = noteHost.querySelector("." + FEE_NOTE_CLASS);
        if (!note) {
          note = document.createElement('p');
          note.className = "cart-item-note " + FEE_NOTE_CLASS;
          noteHost.appendChild(note);
        }
        note.textContent = feeNote;
      }
      var editBlock = row.querySelector('.cart-preview-list-edit');
      if (editBlock) {
        editBlock.style.display = 'none';
      }
    }
  });
}

/**
 * Ensures cart data matches rule: add/remove fee as needed.
 * @param {Object|null} cart
 * @param {Object} helpers
 * @returns {Promise<boolean>} True if mutation occurred
 */
function ensureFeeIntegrity(_x, _x2) {
  return _ensureFeeIntegrity.apply(this, arguments);
}
function _ensureFeeIntegrity() {
  _ensureFeeIntegrity = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(cart, helpers) {
    var _helpers, _helpers$addFeeItem, addFeeItem, _helpers$removeFeeIte, removeFeeItems, feeRequired, feePresent;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          if (helpers === void 0) {
            helpers = {};
          }
          if (cart) {
            _context6.n = 1;
            break;
          }
          return _context6.a(2, false);
        case 1:
          _helpers = helpers, _helpers$addFeeItem = _helpers.addFeeItem, addFeeItem = _helpers$addFeeItem === void 0 ? function () {
            return Promise.resolve();
          } : _helpers$addFeeItem, _helpers$removeFeeIte = _helpers.removeFeeItems, removeFeeItems = _helpers$removeFeeIte === void 0 ? function () {
            return Promise.resolve();
          } : _helpers$removeFeeIte;
          feeRequired = needsFee(cart);
          feePresent = feeExists(cart);
          if (!(feeRequired && !feePresent)) {
            _context6.n = 3;
            break;
          }
          _context6.n = 2;
          return addFeeItem(cart);
        case 2:
          return _context6.a(2, true);
        case 3:
          if (!(!feeRequired && feePresent)) {
            _context6.n = 5;
            break;
          }
          _context6.n = 4;
          return removeFeeItems(cart);
        case 4:
          return _context6.a(2, true);
        case 5:
          return _context6.a(2, false);
      }
    }, _callee6);
  }));
  return _ensureFeeIntegrity.apply(this, arguments);
}
function showFeeLockedMessage() {
  _theme_global_sweet_alert__WEBPACK_IMPORTED_MODULE_0__["default"].fire({
    text: REMOVAL_MESSAGE,
    icon: 'info'
  });
}
function getLineItemIdFromElement(element) {
  if (!element) {
    return null;
  }
  var cartItemId = element.getAttribute('data-cart-itemid');
  if (cartItemId) {
    return String(cartItemId);
  }
  var row = element.closest('[data-item-row]');
  var qtyInput = row ? row.querySelector('.cart-item-qty-input[data-cart-itemid]') : null;
  return qtyInput ? String(qtyInput.getAttribute('data-cart-itemid')) : null;
}
function initFeeGuard(options) {
  if (options === void 0) {
    options = {};
  }
  var cartContentSelector = options.cartContentSelector || '[data-cart-content]';
  var cartContent = document.querySelector(cartContentSelector);
  if (!cartContent) {
    return null;
  }
  var feeNote = options.feeNoteText || DEFAULT_FEE_NOTE;
  var onCartChanged = typeof options.onCartChanged === 'function' ? options.onCartChanged : null;
  var mutationTimeout = null;
  var mutationInFlight = false;
  var rerunRequested = false;
  var handleRemoveClick = function handleRemoveClick(event) {
    var actionable = event.target.closest('.cart-remove, [data-cart-remove]');
    if (!actionable || !cartContent.contains(actionable)) {
      return;
    }
    var lineItemId = getLineItemIdFromElement(actionable);
    if (!lineItemId || !feeLineItemIds.has(lineItemId)) {
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    showFeeLockedMessage();
  };
  var observer = new MutationObserver(function () {
    if (mutationTimeout !== null) {
      return;
    }
    mutationTimeout = window.setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            mutationTimeout = null;
            _context.n = 1;
            return runFeeGuard();
          case 1:
            return _context.a(2);
        }
      }, _callee);
    })), MUTATION_DEBOUNCE_MS);
  });
  cartContent.addEventListener('click', handleRemoveClick, true);
  observer.observe(cartContent, {
    childList: true,
    subtree: true
  });
  function runFeeGuard() {
    return _runFeeGuard.apply(this, arguments);
  } // Initial run
  function _runFeeGuard() {
    _runFeeGuard = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var cart, mutated, _t, _t2;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            if (!mutationInFlight) {
              _context4.n = 1;
              break;
            }
            rerunRequested = true;
            return _context4.a(2);
          case 1:
            _context4.p = 1;
            _context4.n = 2;
            return getActiveCart();
          case 2:
            cart = _context4.v;
            _context4.n = 4;
            break;
          case 3:
            _context4.p = 3;
            _t = _context4.v;
            console.error(_t);
            return _context4.a(2);
          case 4:
            lockFeeUI(cart, cartContent, feeNote);
            mutationInFlight = true;
            _context4.p = 5;
            _context4.n = 6;
            return ensureFeeIntegrity(cart, {
              addFeeItem: function () {
                var _addFeeItem = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(activeCart) {
                  return _regenerator().w(function (_context2) {
                    while (1) switch (_context2.n) {
                      case 0:
                        _context2.n = 1;
                        return fetch("/api/storefront/carts/" + activeCart.id + "/items", {
                          method: 'POST',
                          credentials: 'same-origin',
                          headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify({
                            line_items: [{
                              product_id: FEE_PRODUCT_ID,
                              quantity: 1
                            }]
                          })
                        });
                      case 1:
                        if (onCartChanged) {
                          onCartChanged();
                        } else {
                          window.location.reload();
                        }
                      case 2:
                        return _context2.a(2);
                    }
                  }, _callee2);
                }));
                function addFeeItem(_x3) {
                  return _addFeeItem.apply(this, arguments);
                }
                return addFeeItem;
              }(),
              removeFeeItems: function () {
                var _removeFeeItems = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(activeCart) {
                  var feeItems, lineItemIds;
                  return _regenerator().w(function (_context3) {
                    while (1) switch (_context3.n) {
                      case 0:
                        feeItems = getAllLineItems(activeCart).filter(function (item) {
                          return item.productId === FEE_PRODUCT_ID;
                        });
                        lineItemIds = feeItems.map(function (item) {
                          return item.id;
                        });
                        if (lineItemIds.length) {
                          _context3.n = 1;
                          break;
                        }
                        return _context3.a(2);
                      case 1:
                        _context3.n = 2;
                        return fetch("/api/storefront/carts/" + activeCart.id + "/items", {
                          method: 'DELETE',
                          credentials: 'same-origin',
                          headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify({
                            line_item_ids: lineItemIds
                          })
                        });
                      case 2:
                        if (onCartChanged) {
                          onCartChanged(true);
                        } else {
                          window.location.reload();
                        }
                      case 3:
                        return _context3.a(2);
                    }
                  }, _callee3);
                }));
                function removeFeeItems(_x4) {
                  return _removeFeeItems.apply(this, arguments);
                }
                return removeFeeItems;
              }()
            });
          case 6:
            mutated = _context4.v;
            if (mutated) {
              _context4.n = 7;
              break;
            }
            mutationInFlight = false;
            return _context4.a(2);
          case 7:
            _context4.n = 9;
            break;
          case 8:
            _context4.p = 8;
            _t2 = _context4.v;
            console.error(_t2);
          case 9:
            mutationInFlight = false;
            if (rerunRequested) {
              rerunRequested = false;
              window.setTimeout(runFeeGuard, MUTATION_DEBOUNCE_MS);
            }
          case 10:
            return _context4.a(2);
        }
      }, _callee4, null, [[5, 8], [1, 3]]);
    }));
    return _runFeeGuard.apply(this, arguments);
  }
  runFeeGuard();
  return {
    refresh: runFeeGuard,
    destroy: function destroy() {
      cartContent.removeEventListener('click', handleRemoveClick, true);
      observer.disconnect();
    }
  };
}

/***/ },

/***/ "./assets/js/theme/cart.js"
/*!*********************************!*\
  !*** ./assets/js/theme/cart.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Cart)
/* harmony export */ });
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/debounce */ "./node_modules/lodash/debounce.js");
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_debounce__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_bind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/bind */ "./node_modules/lodash/bind.js");
/* harmony import */ var lodash_bind__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bind__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _common_gift_certificate_validator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/gift-certificate-validator */ "./assets/js/theme/common/gift-certificate-validator.js");
/* harmony import */ var _common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./common/utils/translations-utils */ "./assets/js/theme/common/utils/translations-utils.js");
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _cart_shipping_estimator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./cart/shipping-estimator */ "./assets/js/theme/cart/shipping-estimator.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
/* harmony import */ var _common_cart_item_details__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./common/cart-item-details */ "./assets/js/theme/common/cart-item-details.js");
/* harmony import */ var _custom_fee_guard__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../custom/fee-guard */ "./assets/js/custom/fee-guard.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }









var Cart = /*#__PURE__*/function (_PageManager) {
  function Cart() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(Cart, _PageManager);
  var _proto = Cart.prototype;
  _proto.onReady = function onReady() {
    var _this = this;
    this.$modal = null;
    this.$cartPageContent = $('[data-cart]');
    this.$cartContent = $('[data-cart-content]');
    this.$cartMessages = $('[data-cart-status]');
    this.$cartTotals = $('[data-cart-totals]');
    this.$cartAdditionalCheckoutBtns = $('[data-cart-additional-checkout-buttons]');
    this.$overlay = $('[data-cart] .loadingOverlay').hide(); // TODO: temporary until roper pulls in his cart components
    this.$activeCartItemId = null;
    this.$activeCartItemBtnAction = null;
    this.feeGuard = (0,_custom_fee_guard__WEBPACK_IMPORTED_MODULE_10__["default"])({
      cartContentSelector: '[data-cart-content]',
      onCartChanged: function onCartChanged(remove) {
        return _this.refreshContent(remove);
      }
    });
    this.setApplePaySupport();
    this.bindEvents();
  };
  _proto.setApplePaySupport = function setApplePaySupport() {
    if (window.ApplePaySession) {
      this.$cartPageContent.addClass('apple-pay-supported');
    }
  };
  _proto.cartUpdate = function cartUpdate($target) {
    var _this2 = this;
    var itemId = $target.data('cartItemid');
    this.$activeCartItemId = itemId;
    this.$activeCartItemBtnAction = $target.data('action');
    var $el = $("#qty-" + itemId);
    var oldQty = parseInt($el.val(), 10);
    var maxQty = parseInt($el.data('quantityMax'), 10);
    var minQty = parseInt($el.data('quantityMin'), 10);
    var minError = $el.data('quantityMinError');
    var maxError = $el.data('quantityMaxError');
    var newQty = $target.data('action') === 'inc' ? oldQty + 1 : oldQty - 1;
    // Does not quality for min/max quantity
    if (newQty < minQty) {
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: minError,
        icon: 'error'
      });
    } else if (maxQty > 0 && newQty > maxQty) {
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: maxError,
        icon: 'error'
      });
    }
    this.$overlay.show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.itemUpdate(itemId, newQty, function (err, response) {
      _this2.$overlay.hide();
      if (response.data.status === 'succeed') {
        // if the quantity is changed "1" from "0", we have to remove the row.
        var remove = newQty === 0;
        _this2.refreshContent(remove);
      } else {
        $el.val(oldQty);
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: response.data.errors.join('\n'),
          icon: 'error'
        });
      }
    });
  };
  _proto.cartUpdateQtyTextChange = function cartUpdateQtyTextChange($target, preVal) {
    var _this3 = this;
    if (preVal === void 0) {
      preVal = null;
    }
    var itemId = $target.data('cartItemid');
    var $el = $("#qty-" + itemId);
    var maxQty = parseInt($el.data('quantityMax'), 10);
    var minQty = parseInt($el.data('quantityMin'), 10);
    var oldQty = preVal !== null ? preVal : minQty;
    var minError = $el.data('quantityMinError');
    var maxError = $el.data('quantityMaxError');
    var newQty = parseInt(Number($el.val()), 10);
    var invalidEntry;

    // Does not quality for min/max quantity
    if (!newQty) {
      invalidEntry = $el.val();
      $el.val(oldQty);
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: this.context.invalidEntryMessage.replace('[ENTRY]', invalidEntry),
        icon: 'error'
      });
    } else if (newQty < minQty) {
      $el.val(oldQty);
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: minError,
        icon: 'error'
      });
    } else if (maxQty > 0 && newQty > maxQty) {
      $el.val(oldQty);
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: maxError,
        icon: 'error'
      });
    }
    this.$overlay.show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.itemUpdate(itemId, newQty, function (err, response) {
      _this3.$overlay.hide();
      if (response.data.status === 'succeed') {
        // if the quantity is changed "1" from "0", we have to remove the row.
        var remove = newQty === 0;
        _this3.refreshContent(remove);
      } else {
        $el.val(oldQty);
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: response.data.errors.join('\n'),
          icon: 'error'
        });
      }
    });
  };
  _proto.cartRemoveItem = function cartRemoveItem(itemId) {
    var _this4 = this;
    this.$overlay.show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.itemRemove(itemId, function (err, response) {
      if (response.data.status === 'succeed') {
        _this4.refreshContent(true);
      } else {
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: response.data.errors.join('\n'),
          icon: 'error'
        });
      }
    });
  };
  _proto.cartEditOptions = function cartEditOptions(itemId, productId) {
    var _this5 = this;
    var context = Object.assign({
      productForChangeId: productId
    }, this.context);
    var modal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__.defaultModal)();
    if (this.$modal === null) {
      this.$modal = $('#modal');
    }
    var options = {
      template: 'cart/modals/configure-product'
    };
    modal.open();
    this.$modal.find('.modal-content').addClass('hide-content');
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.productAttributes.configureInCart(itemId, options, function (err, response) {
      modal.updateContent(response.content);
      var optionChangeHandler = function optionChangeHandler() {
        var $productOptionsContainer = $('[data-product-attributes-wrapper]', _this5.$modal);
        var modalBodyReservedHeight = $productOptionsContainer.outerHeight();
        if ($productOptionsContainer.length && modalBodyReservedHeight) {
          $productOptionsContainer.css('height', modalBodyReservedHeight);
        }
      };
      if (_this5.$modal.hasClass('open')) {
        optionChangeHandler();
      } else {
        _this5.$modal.one(_global_modal__WEBPACK_IMPORTED_MODULE_7__.ModalEvents.opened, optionChangeHandler);
      }
      _this5.productDetails = new _common_cart_item_details__WEBPACK_IMPORTED_MODULE_9__["default"](_this5.$modal, context);
      _this5.bindGiftWrappingForm();
    });
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].hooks.on('product-option-change', function (event, currentTarget) {
      var $form = $(currentTarget).find('form');
      var $submit = $('input.button', $form);
      var $messageBox = $('.alertMessageBox');
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.productAttributes.optionChange(productId, $form.serialize(), function (err, result) {
        var data = result.data || {};
        if (err) {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
            text: err,
            icon: 'error'
          });
          return false;
        }
        if (data.purchasing_message) {
          $('p.alertBox-message', $messageBox).text(data.purchasing_message);
          $submit.prop('disabled', true);
          $messageBox.show();
        } else {
          $submit.prop('disabled', false);
          $messageBox.hide();
        }
        if (!data.purchasable || !data.instock) {
          $submit.prop('disabled', true);
        } else {
          $submit.prop('disabled', false);
        }
      });
    });
  };
  _proto.refreshContent = function refreshContent(remove) {
    var _this6 = this;
    var $cartItemsRows = $('[data-item-row]', this.$cartContent);
    var $cartPageTitle = $('[data-cart-page-title]');
    var options = {
      template: {
        content: 'cart/content',
        totals: 'cart/totals',
        pageTitle: 'cart/page-title',
        statusMessages: 'cart/status-messages',
        additionalCheckoutButtons: 'cart/additional-checkout-buttons'
      }
    };
    this.$overlay.show();

    // Remove last item from cart? Reload
    if (remove && $cartItemsRows.length === 1) {
      return window.location.reload();
    }
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.getContent(options, function (err, response) {
      _this6.$cartContent.html(response.content);
      _this6.$cartTotals.html(response.totals);
      _this6.$cartMessages.html(response.statusMessages);
      _this6.$cartAdditionalCheckoutBtns.html(response.additionalCheckoutButtons);
      $cartPageTitle.replaceWith(response.pageTitle);
      _this6.bindEvents();
      _this6.$overlay.hide();
      var quantity = $('[data-cart-quantity]', _this6.$cartContent).data('cartQuantity') || 0;
      $('body').trigger('cart-quantity-update', quantity);
      $("[data-cart-itemid='" + _this6.$activeCartItemId + "']", _this6.$cartContent).filter("[data-action='" + _this6.$activeCartItemBtnAction + "']").trigger('focus');
    });
  };
  _proto.bindCartEvents = function bindCartEvents() {
    var _this7 = this;
    var debounceTimeout = 400;
    var cartUpdate = lodash_bind__WEBPACK_IMPORTED_MODULE_1___default()(lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.cartUpdate, debounceTimeout), this);
    var cartUpdateQtyTextChange = lodash_bind__WEBPACK_IMPORTED_MODULE_1___default()(lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.cartUpdateQtyTextChange, debounceTimeout), this);
    var cartRemoveItem = lodash_bind__WEBPACK_IMPORTED_MODULE_1___default()(lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.cartRemoveItem, debounceTimeout), this);
    var preVal;

    // cart update
    $('[data-cart-update]', this.$cartContent).on('click', function (event) {
      var $target = $(event.currentTarget);
      event.preventDefault();

      // update cart quantity
      cartUpdate($target);
    });

    // cart qty manually updates
    $('.cart-item-qty-input', this.$cartContent).on('focus', function onQtyFocus() {
      preVal = this.value;
    }).change(function (event) {
      var $target = $(event.currentTarget);
      event.preventDefault();

      // update cart quantity
      cartUpdateQtyTextChange($target, preVal);
    });
    $('.cart-remove', this.$cartContent).on('click', function (event) {
      var itemId = $(event.currentTarget).data('cartItemid');
      var string = $(event.currentTarget).data('confirmDelete');
      _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: string,
        icon: 'warning',
        showCancelButton: true,
        cancelButtonText: _this7.context.cancelButtonText
      }).then(function (result) {
        if (result.value) {
          // remove item from cart
          cartRemoveItem(itemId);
        }
      });
      event.preventDefault();
    });
    $('[data-item-edit]', this.$cartContent).on('click', function (event) {
      var itemId = $(event.currentTarget).data('itemEdit');
      var productId = $(event.currentTarget).data('productId');
      event.preventDefault();
      // edit item in cart
      _this7.cartEditOptions(itemId, productId);
    });
  };
  _proto.bindPromoCodeEvents = function bindPromoCodeEvents() {
    var _this8 = this;
    var $couponContainer = $('.coupon-code');
    var $couponForm = $('.coupon-form');
    var $codeInput = $('[name="couponcode"]', $couponForm);
    $('.coupon-code-add').on('click', function (event) {
      event.preventDefault();
      $(event.currentTarget).hide();
      $couponContainer.show();
      $('.coupon-code-cancel').show();
      $codeInput.trigger('focus');
    });
    $('.coupon-code-cancel').on('click', function (event) {
      event.preventDefault();
      $couponContainer.hide();
      $('.coupon-code-cancel').hide();
      $('.coupon-code-add').show();
    });
    $couponForm.on('submit', function (event) {
      var code = $codeInput.val();
      event.preventDefault();

      // Empty code
      if (!code) {
        return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: $codeInput.data('error'),
          icon: 'error'
        });
      }
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.applyCode(code, function (err, response) {
        if (response.data.status === 'success') {
          _this8.refreshContent();
        } else {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
            html: response.data.errors.join('\n'),
            icon: 'error'
          });
        }
      });
    });
  };
  _proto.bindGiftCertificateEvents = function bindGiftCertificateEvents() {
    var _this9 = this;
    var $certContainer = $('.gift-certificate-code');
    var $certForm = $('.cart-gift-certificate-form');
    var $certInput = $('[name="certcode"]', $certForm);
    $('.gift-certificate-add').on('click', function (event) {
      event.preventDefault();
      $(event.currentTarget).toggle();
      $certContainer.toggle();
      $('.gift-certificate-cancel').toggle();
    });
    $('.gift-certificate-cancel').on('click', function (event) {
      event.preventDefault();
      $certContainer.toggle();
      $('.gift-certificate-add').toggle();
      $('.gift-certificate-cancel').toggle();
    });
    $certForm.on('submit', function (event) {
      var code = $certInput.val();
      event.preventDefault();
      if (!(0,_common_gift_certificate_validator__WEBPACK_IMPORTED_MODULE_3__["default"])(code)) {
        var validationDictionary = (0,_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__.createTranslationDictionary)(_this9.context);
        return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: validationDictionary.invalid_gift_certificate,
          icon: 'error'
        });
      }
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.applyGiftCertificate(code, function (err, resp) {
        if (resp.data.status === 'success') {
          _this9.refreshContent();
        } else {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
            html: resp.data.errors.join('\n'),
            icon: 'error'
          });
        }
      });
    });
  };
  _proto.bindGiftWrappingEvents = function bindGiftWrappingEvents() {
    var _this0 = this;
    var modal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__.defaultModal)();
    $('[data-item-giftwrap]').on('click', function (event) {
      var itemId = $(event.currentTarget).data('itemGiftwrap');
      var options = {
        template: 'cart/modals/gift-wrapping-form'
      };
      event.preventDefault();
      modal.open();
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.getItemGiftWrappingOptions(itemId, options, function (err, response) {
        modal.updateContent(response.content);
        _this0.bindGiftWrappingForm();
      });
    });
  };
  _proto.bindGiftWrappingForm = function bindGiftWrappingForm() {
    $('.giftWrapping-select').on('change', function (event) {
      var $select = $(event.currentTarget);
      var id = $select.val();
      var index = $select.data('index');
      if (!id) {
        return;
      }
      var allowMessage = $select.find("option[value=" + id + "]").data('allowMessage');
      $(".giftWrapping-image-" + index).hide();
      $("#giftWrapping-image-" + index + "-" + id).show();
      if (allowMessage) {
        $("#giftWrapping-message-" + index).show();
      } else {
        $("#giftWrapping-message-" + index).hide();
      }
    });
    $('.giftWrapping-select').trigger('change');
    function toggleViews() {
      var value = $('input:radio[name ="giftwraptype"]:checked').val();
      var $singleForm = $('.giftWrapping-single');
      var $multiForm = $('.giftWrapping-multiple');
      if (value === 'same') {
        $singleForm.show();
        $multiForm.hide();
      } else {
        $singleForm.hide();
        $multiForm.show();
      }
    }
    $('[name="giftwraptype"]').on('click', toggleViews);
    toggleViews();
  };
  _proto.bindEvents = function bindEvents() {
    this.bindCartEvents();
    this.bindPromoCodeEvents();
    this.bindGiftWrappingEvents();
    this.bindGiftCertificateEvents();

    // initiate shipping estimator module
    var shippingErrorMessages = {
      country: this.context.shippingCountryErrorMessage,
      province: this.context.shippingProvinceErrorMessage
    };
    this.shippingEstimator = new _cart_shipping_estimator__WEBPACK_IMPORTED_MODULE_6__["default"]($('[data-shipping-estimator]'), shippingErrorMessages);
  };
  return Cart;
}(_page_manager__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ },

/***/ "./assets/js/theme/cart/shipping-estimator.js"
/*!****************************************************!*\
  !*** ./assets/js/theme/cart/shipping-estimator.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ShippingEstimator)
/* harmony export */ });
/* harmony import */ var _common_state_country__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../common/state-country */ "./assets/js/theme/common/state-country.js");
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../common/nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _common_collapsible__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../common/collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var _global_sweet_alert__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");






var ShippingEstimator = /*#__PURE__*/function () {
  function ShippingEstimator($element, shippingErrorMessages) {
    this.$element = $element;
    this.$state = $('[data-field-type="State"]', this.$element);
    this.isEstimatorFormOpened = false;
    this.shippingErrorMessages = shippingErrorMessages;
    this.initFormValidation();
    this.bindStateCountryChange();
    this.bindEstimatorEvents();
  }
  var _proto = ShippingEstimator.prototype;
  _proto.initFormValidation = function initFormValidation() {
    var _this = this;
    var shippingEstimatorAlert = $('.shipping-quotes');
    this.shippingEstimator = 'form[data-shipping-estimator]';
    this.shippingValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_1__["default"])({
      submit: this.shippingEstimator + " .shipping-estimate-submit",
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__.announceInputErrorMessage
    });
    $('.shipping-estimate-submit', this.$element).on('click', function (event) {
      // estimator error messages are being injected in html as a result
      // of user submit; clearing and adding role on submit provides
      // regular announcement of these error messages
      if (shippingEstimatorAlert.attr('role')) {
        shippingEstimatorAlert.removeAttr('role');
      }
      shippingEstimatorAlert.attr('role', 'alert');
      // When switching between countries, the state/region is dynamic
      // Only perform a check for all fields when country has a value
      // Otherwise areAll('valid') will check country for validity
      if ($(_this.shippingEstimator + " select[name=\"shipping-country\"]").val()) {
        _this.shippingValidator.performCheck();
      }
      if (_this.shippingValidator.areAll('valid')) {
        return;
      }
      event.preventDefault();
    });
    this.bindValidation();
    this.bindStateValidation();
    this.bindUPSRates();
  };
  _proto.bindValidation = function bindValidation() {
    this.shippingValidator.add([{
      selector: this.shippingEstimator + " select[name=\"shipping-country\"]",
      validate: function validate(cb, val) {
        var countryId = Number(val);
        var result = countryId !== 0 && !Number.isNaN(countryId);
        cb(result);
      },
      errorMessage: this.shippingErrorMessages.country
    }]);
  };
  _proto.bindStateValidation = function bindStateValidation() {
    var _this2 = this;
    this.shippingValidator.add([{
      selector: $(this.shippingEstimator + " select[name=\"shipping-state\"]"),
      validate: function validate(cb) {
        var result;
        var $ele = $(_this2.shippingEstimator + " select[name=\"shipping-state\"]");
        if ($ele.length) {
          var eleVal = $ele.val();
          result = eleVal && eleVal.length && eleVal !== 'State/province';
        }
        cb(result);
      },
      errorMessage: this.shippingErrorMessages.province
    }]);
  }

  /**
   * Toggle between default shipping and ups shipping rates
   */;
  _proto.bindUPSRates = function bindUPSRates() {
    var UPSRateToggle = '.estimator-form-toggleUPSRate';
    $('body').on('click', UPSRateToggle, function (event) {
      var $estimatorFormUps = $('.estimator-form--ups');
      var $estimatorFormDefault = $('.estimator-form--default');
      event.preventDefault();
      $estimatorFormUps.toggleClass('u-hiddenVisually');
      $estimatorFormDefault.toggleClass('u-hiddenVisually');
    });
  };
  _proto.bindStateCountryChange = function bindStateCountryChange() {
    var _this3 = this;
    var $last;

    // Requests the states for a country with AJAX
    (0,_common_state_country__WEBPACK_IMPORTED_MODULE_0__["default"])(this.$state, this.context, {
      useIdForStates: true
    }, function (err, field) {
      if (err) {
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_5__["default"].fire({
          text: err,
          icon: 'error'
        });
        throw new Error(err);
      }
      var $field = $(field);
      if (_this3.shippingValidator.getStatus(_this3.$state) !== 'undefined') {
        _this3.shippingValidator.remove(_this3.$state);
      }
      if ($last) {
        _this3.shippingValidator.remove($last);
      }
      if ($field.is('select')) {
        $last = field;
        _this3.bindStateValidation();
      } else {
        $field.attr('placeholder', 'State/province');
        _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__.Validators.cleanUpStateValidation(field);
      }

      // When you change a country, you swap the state/province between an input and a select dropdown
      // Not all countries require the province to be filled
      // We have to remove this class when we swap since nod validation doesn't cleanup for us
      $(_this3.shippingEstimator).find('.form-field--success').removeClass('form-field--success');
    });
  };
  _proto.toggleEstimatorFormState = function toggleEstimatorFormState(toggleButton, buttonSelector, $toggleContainer) {
    var changeAttributesOnToggle = function changeAttributesOnToggle(selectorToActivate) {
      $(toggleButton).attr('aria-labelledby', selectorToActivate);
      $(buttonSelector).text($("#" + selectorToActivate).text());
    };
    if (!this.isEstimatorFormOpened) {
      changeAttributesOnToggle('estimator-close');
      $toggleContainer.removeClass('u-hidden');
    } else {
      changeAttributesOnToggle('estimator-add');
      $toggleContainer.addClass('u-hidden');
    }
    this.isEstimatorFormOpened = !this.isEstimatorFormOpened;
  };
  _proto.bindEstimatorEvents = function bindEstimatorEvents() {
    var _this4 = this;
    var $estimatorContainer = $('.shipping-estimator');
    var $estimatorForm = $('.estimator-form');
    (0,_common_collapsible__WEBPACK_IMPORTED_MODULE_4__["default"])();
    $estimatorForm.on('submit', function (event) {
      var params = {
        country_id: $('[name="shipping-country"]', $estimatorForm).val(),
        state_id: $('[name="shipping-state"]', $estimatorForm).val(),
        city: $('[name="shipping-city"]', $estimatorForm).val(),
        zip_code: $('[name="shipping-zip"]', $estimatorForm).val()
      };
      event.preventDefault();
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.getShippingQuotes(params, 'cart/shipping-quotes', function (err, response) {
        $('.shipping-quotes').html(response.content);

        // bind the select button
        $('.select-shipping-quote').on('click', function (clickEvent) {
          var quoteId = $('.shipping-quote:checked').val();
          clickEvent.preventDefault();
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.submitShippingQuote(quoteId, function () {
            window.location.reload();
          });
        });
      });
    });
    $('.shipping-estimate-show').on('click', function (event) {
      event.preventDefault();
      _this4.toggleEstimatorFormState(event.currentTarget, '.shipping-estimate-show__btn-name', $estimatorContainer);
    });
  };
  return ShippingEstimator;
}();


/***/ },

/***/ "./assets/js/theme/common/cart-item-details.js"
/*!*****************************************************!*\
  !*** ./assets/js/theme/common/cart-item-details.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CartItemDetails)
/* harmony export */ });
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/isEmpty */ "./node_modules/lodash/isEmpty.js");
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _product_details_base__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./product-details-base */ "./assets/js/theme/common/product-details-base.js");
/* harmony import */ var _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/ie-helpers */ "./assets/js/theme/common/utils/ie-helpers.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }



var CartItemDetails = /*#__PURE__*/function (_ProductDetailsBase) {
  function CartItemDetails($scope, context, productAttributesData) {
    var _this;
    if (productAttributesData === void 0) {
      productAttributesData = {};
    }
    _this = _ProductDetailsBase.call(this, $scope, context) || this;
    var $form = $('#CartEditProductFieldsForm', _this.$scope);
    var $productOptionsElement = $('[data-product-attributes-wrapper]', $form);
    var hasOptions = $productOptionsElement.html().trim().length;
    var hasDefaultOptions = $productOptionsElement.find('[data-default]').length;
    $productOptionsElement.on('change', function () {
      _this.setProductVariant();
    });
    var optionChangeCallback = _product_details_base__WEBPACK_IMPORTED_MODULE_2__.optionChangeDecorator.call(_this, hasDefaultOptions);

    // Update product attributes. Also update the initial view in case items are oos
    // or have default variant properties that change the view
    if ((lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0___default()(productAttributesData) || hasDefaultOptions) && hasOptions) {
      var productId = _this.context.productForChangeId;
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.productAttributes.optionChange(productId, $form.serialize(), 'products/bulk-discount-rates', optionChangeCallback);
    } else {
      _this.updateProductAttributes(productAttributesData);
    }
    return _this;
  }
  _inheritsLoose(CartItemDetails, _ProductDetailsBase);
  var _proto = CartItemDetails.prototype;
  _proto.setProductVariant = function setProductVariant() {
    var unsatisfiedRequiredFields = [];
    var options = [];
    $.each($('[data-product-attribute]'), function (index, value) {
      var optionLabel = value.children[0].innerText;
      var optionTitle = optionLabel.split(':')[0].trim();
      var required = optionLabel.toLowerCase().includes('required');
      var type = value.getAttribute('data-product-attribute');
      if ((type === 'input-file' || type === 'input-text' || type === 'input-number') && value.querySelector('input').value === '' && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === 'textarea' && value.querySelector('textarea').value === '' && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === 'date') {
        var isSatisfied = Array.from(value.querySelectorAll('select')).every(function (select) {
          return select.selectedIndex !== 0;
        });
        if (isSatisfied) {
          var dateString = Array.from(value.querySelectorAll('select')).map(function (x) {
            return x.value;
          }).join('-');
          options.push(optionTitle + ":" + dateString);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === 'set-select') {
        var select = value.querySelector('select');
        var selectedIndex = select.selectedIndex;
        if (selectedIndex !== 0) {
          options.push(optionTitle + ":" + select.options[selectedIndex].innerText);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === 'set-rectangle' || type === 'set-radio' || type === 'swatch' || type === 'input-checkbox' || type === 'product-list') {
        var checked = value.querySelector(':checked');
        if (checked) {
          var getSelectedOptionLabel = function getSelectedOptionLabel() {
            var productVariantslist = (0,_utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__.convertIntoArray)(value.children);
            var matchLabelForCheckedInput = function matchLabelForCheckedInput(inpt) {
              return inpt.dataset.productAttributeValue === checked.value;
            };
            return productVariantslist.filter(matchLabelForCheckedInput)[0];
          };
          if (type === 'set-rectangle' || type === 'set-radio' || type === 'product-list') {
            var label = _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__.isBrowserIE ? getSelectedOptionLabel().innerText.trim() : checked.labels[0].innerText;
            if (label) {
              options.push(optionTitle + ":" + label);
            }
          }
          if (type === 'swatch') {
            var _label = _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__.isBrowserIE ? getSelectedOptionLabel().children[0] : checked.labels[0].children[0];
            if (_label) {
              options.push(optionTitle + ":" + _label.title);
            }
          }
          if (type === 'input-checkbox') {
            options.push(optionTitle + ":Yes");
          }
          return;
        }
        if (type === 'input-checkbox') {
          options.push(optionTitle + ":No");
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
    });
    var productVariant = unsatisfiedRequiredFields.length === 0 ? options.sort().join(', ') : 'unsatisfied';
    var view = $('.modal-header-title');
    if (productVariant) {
      productVariant = productVariant === 'unsatisfied' ? '' : productVariant;
      if (view.attr('data-event-type')) {
        view.attr('data-product-variant', productVariant);
      } else {
        var productName = view.html().match(/'(.*?)'/)[1];
        var card = $("[data-name=\"" + productName + "\"]");
        card.attr('data-product-variant', productVariant);
      }
    }
  }

  /**
   * Hide or mark as unavailable out of stock attributes if enabled
   * @param  {Object} data Product attribute data
   */;
  _proto.updateProductAttributes = function updateProductAttributes(data) {
    _ProductDetailsBase.prototype.updateProductAttributes.call(this, data);
    this.$scope.find('.modal-content').removeClass('hide-content');
  };
  return CartItemDetails;
}(_product_details_base__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ },

/***/ "./assets/js/theme/common/gift-certificate-validator.js"
/*!**************************************************************!*\
  !*** ./assets/js/theme/common/gift-certificate-validator.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(cert) {
  if (typeof cert !== 'string' || cert.length === 0) {
    return false;
  }

  // Add any custom gift certificate validation logic here
  return true;
}

/***/ },

/***/ "./assets/js/theme/common/state-country.js"
/*!*************************************************!*\
  !*** ./assets/js/theme/common/state-country.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_each__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/each */ "./node_modules/lodash/each.js");
/* harmony import */ var lodash_each__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_each__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/isEmpty */ "./node_modules/lodash/isEmpty.js");
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash_transform__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash/transform */ "./node_modules/lodash/transform.js");
/* harmony import */ var lodash_transform__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_transform__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _utils_form_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../global/modal */ "./assets/js/theme/global/modal.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");







/**
 * If there are no options from bcapp, a text field will be sent. This will create a select element to hold options after the remote request.
 * @returns {jQuery|HTMLElement}
 */
function makeStateRequired(stateElement, context) {
  var attrs = lodash_transform__WEBPACK_IMPORTED_MODULE_2___default()(stateElement.prop('attributes'), function (result, item) {
    var ret = result;
    ret[item.name] = item.value;
    return ret;
  });
  var replacementAttributes = {
    id: attrs.id,
    'data-label': attrs['data-label'],
    "class": 'form-select',
    name: attrs.name,
    'data-field-type': attrs['data-field-type']
  };
  stateElement.replaceWith($('<select></select>', replacementAttributes));
  var $newElement = $('[data-field-type="State"]');
  var $hiddenInput = $('[name*="FormFieldIsText"]');
  if ($hiddenInput.length !== 0) {
    $hiddenInput.remove();
  }
  if ($newElement.prev().find('small').length === 0) {
    // String is injected from localizer
    $newElement.prev().append("<small>" + context.required + "</small>");
  } else {
    $newElement.prev().find('small').show();
  }
  return $newElement;
}

/**
 * If a country with states is the default, a select will be sent,
 * In this case we need to be able to switch to an input field and hide the required field
 */
function makeStateOptional(stateElement) {
  var attrs = lodash_transform__WEBPACK_IMPORTED_MODULE_2___default()(stateElement.prop('attributes'), function (result, item) {
    var ret = result;
    ret[item.name] = item.value;
    return ret;
  });
  var replacementAttributes = {
    type: 'text',
    id: attrs.id,
    'data-label': attrs['data-label'],
    "class": 'form-input',
    name: attrs.name,
    'data-field-type': attrs['data-field-type']
  };
  stateElement.replaceWith($('<input />', replacementAttributes));
  var $newElement = $('[data-field-type="State"]');
  if ($newElement.length !== 0) {
    (0,_utils_form_utils__WEBPACK_IMPORTED_MODULE_4__.insertStateHiddenField)($newElement);
    $newElement.prev().find('small').hide();
  }
  return $newElement;
}

/**
 * Adds the array of options from the remote request to the newly created select box.
 * @param {Object} statesArray
 * @param {jQuery} $selectElement
 * @param {Object} options
 */
function addOptions(statesArray, $selectElement, options) {
  var container = [];
  container.push("<option value=\"\">" + statesArray.prefix + "</option>");
  if (!lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()($selectElement)) {
    lodash_each__WEBPACK_IMPORTED_MODULE_0___default()(statesArray.states, function (stateObj) {
      if (options.useIdForStates) {
        container.push("<option value=\"" + stateObj.id + "\">" + stateObj.name + "</option>");
      } else {
        container.push("<option value=\"" + stateObj.name + "\">" + (stateObj.label ? stateObj.label : stateObj.name) + "</option>");
      }
    });
    $selectElement.html(container.join(' '));
  }
}

/**
 *
 * @param {jQuery} stateElement
 * @param {Object} context
 * @param {Object} options
 * @param {Function} callback
 */
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(stateElement, context, options, callback) {
  if (context === void 0) {
    context = {};
  }
  /**
   * Backwards compatible for three parameters instead of four
   *
   * Available options:
   *
   * useIdForStates {Bool} - Generates states dropdown using id for values instead of strings
   */
  if (typeof options === 'function') {
    /* eslint-disable no-param-reassign */
    callback = options;
    options = {};
    /* eslint-enable no-param-reassign */
  }
  $('select[data-field-type="Country"]').on('change', function (event) {
    var countryName = $(event.currentTarget).val();
    if (countryName === '') {
      return;
    }
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__["default"].api.country.getByName(countryName, function (err, response) {
      if (err) {
        (0,_global_modal__WEBPACK_IMPORTED_MODULE_5__.showAlertModal)(context.state_error);
        return callback(err);
      }
      var $currentInput = $('[data-field-type="State"]');
      if (!lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()(response.data.states)) {
        // The element may have been replaced with a select, reselect it
        var $selectElement = makeStateRequired($currentInput, context);
        addOptions(response.data, $selectElement, options);
        callback(null, $selectElement);
      } else {
        var newElement = makeStateOptional($currentInput, context);
        callback(null, newElement);
      }
    });
  });
}

/***/ },

/***/ "./assets/js/theme/common/utils/translations-utils.js"
/*!************************************************************!*\
  !*** ./assets/js/theme/common/utils/translations-utils.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createTranslationDictionary: () => (/* binding */ createTranslationDictionary)
/* harmony export */ });
var TRANSLATIONS = 'translations';
var isTranslationDictionaryNotEmpty = function isTranslationDictionaryNotEmpty(dictionary) {
  return !!Object.keys(dictionary[TRANSLATIONS]).length;
};
var chooseActiveDictionary = function chooseActiveDictionary() {
  for (var i = 0; i < arguments.length; i++) {
    var dictionary = JSON.parse(i < 0 || arguments.length <= i ? undefined : arguments[i]);
    if (isTranslationDictionaryNotEmpty(dictionary)) {
      return dictionary;
    }
  }
};

/**
 * defines Translation Dictionary to use
 * @param context provides access to 3 validation JSONs from en.json:
 * validation_messages, validation_fallback_messages and default_messages
 * @returns {Object}
 */
var createTranslationDictionary = function createTranslationDictionary(context) {
  var validationDictionaryJSON = context.validationDictionaryJSON,
    validationFallbackDictionaryJSON = context.validationFallbackDictionaryJSON,
    validationDefaultDictionaryJSON = context.validationDefaultDictionaryJSON;
  var activeDictionary = chooseActiveDictionary(validationDictionaryJSON, validationFallbackDictionaryJSON, validationDefaultDictionaryJSON);
  var localizations = Object.values(activeDictionary[TRANSLATIONS]);
  var translationKeys = Object.keys(activeDictionary[TRANSLATIONS]).map(function (key) {
    return key.split('.').pop();
  });
  return translationKeys.reduce(function (acc, key, i) {
    acc[key] = localizations[i];
    return acc;
  }, {});
};

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jYXJ0X2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzBCQUNBLHVLQUFBQSxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFBLGtCQUFBQyxDQUFBLEdBQUFKLENBQUEsQ0FBQUssV0FBQSw4QkFBQUMsRUFBQU4sQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBQyxDQUFBLEdBQUFMLENBQUEsSUFBQUEsQ0FBQSxDQUFBTSxTQUFBLFlBQUFDLFNBQUEsR0FBQVAsQ0FBQSxHQUFBTyxTQUFBLEVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxNQUFBLENBQUFMLENBQUEsQ0FBQUMsU0FBQSxVQUFBSyxtQkFBQSxDQUFBSCxDQUFBLHVCQUFBVixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBRSxDQUFBLEVBQUFDLENBQUEsRUFBQUcsQ0FBQSxFQUFBSSxDQUFBLE1BQUFDLENBQUEsR0FBQVgsQ0FBQSxRQUFBWSxDQUFBLE9BQUFDLENBQUEsS0FBQUYsQ0FBQSxLQUFBYixDQUFBLEtBQUFnQixDQUFBLEVBQUFwQixDQUFBLEVBQUFxQixDQUFBLEVBQUFDLENBQUEsRUFBQU4sQ0FBQSxFQUFBTSxDQUFBLENBQUFDLElBQUEsQ0FBQXZCLENBQUEsTUFBQXNCLENBQUEsV0FBQUEsRUFBQXJCLENBQUEsRUFBQUMsQ0FBQSxXQUFBTSxDQUFBLEdBQUFQLENBQUEsRUFBQVEsQ0FBQSxNQUFBRyxDQUFBLEdBQUFaLENBQUEsRUFBQW1CLENBQUEsQ0FBQWYsQ0FBQSxHQUFBRixDQUFBLEVBQUFtQixDQUFBLGdCQUFBQyxFQUFBcEIsQ0FBQSxFQUFBRSxDQUFBLFNBQUFLLENBQUEsR0FBQVAsQ0FBQSxFQUFBVSxDQUFBLEdBQUFSLENBQUEsRUFBQUgsQ0FBQSxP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QUEsRUFBQztFQUVwRyxPQUFPRixlQUFlLENBQUNHLE1BQU0sQ0FBQyxVQUFDQyxHQUFHLEVBQUVILEdBQUcsRUFBRTFmLENBQUMsRUFBSztJQUMzQzZmLEdBQUcsQ0FBQ0gsR0FBRyxDQUFDLEdBQUdILGFBQWEsQ0FBQ3ZmLENBQUMsQ0FBQztJQUMzQixPQUFPNmYsR0FBRztFQUNkLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztBQUNWLENBQUMsQyIsInNvdXJjZXMiOlsid2VicGFjazovL1Jvb3RzLy4vYXNzZXRzL2pzL2N1c3RvbS9mZWUtZ3VhcmQuanMiLCJ3ZWJwYWNrOi8vUm9vdHMvLi9hc3NldHMvanMvdGhlbWUvY2FydC5qcyIsIndlYnBhY2s6Ly9Sb290cy8uL2Fzc2V0cy9qcy90aGVtZS9jYXJ0L3NoaXBwaW5nLWVzdGltYXRvci5qcyIsIndlYnBhY2s6Ly9Sb290cy8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vY2FydC1pdGVtLWRldGFpbHMuanMiLCJ3ZWJwYWNrOi8vUm9vdHMvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL2dpZnQtY2VydGlmaWNhdGUtdmFsaWRhdG9yLmpzIiwid2VicGFjazovL1Jvb3RzLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi9zdGF0ZS1jb3VudHJ5LmpzIiwid2VicGFjazovL1Jvb3RzLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi91dGlscy90cmFuc2xhdGlvbnMtdXRpbHMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHN3YWwgZnJvbSAnLi4vdGhlbWUvZ2xvYmFsL3N3ZWV0LWFsZXJ0JztcblxuY29uc3QgTUFJTl9QUk9EVUNUX0lEID0gMTA3O1xuY29uc3QgRkVFX1BST0RVQ1RfSUQgPSAxMTQ7XG5jb25zdCBDVVNUT01JWkFUSU9OX09QVElPTl9OQU1FUyA9IFsndGV4dCcsICdiYWNrVGV4dCddO1xuY29uc3QgQ0FSVF9FTkRQT0lOVCA9ICcvYXBpL3N0b3JlZnJvbnQvY2FydHM/aW5jbHVkZT1saW5lSXRlbXMucGh5c2ljYWxJdGVtcy5vcHRpb25zLGxpbmVJdGVtcy5kaWdpdGFsSXRlbXMub3B0aW9ucyc7XG5jb25zdCBERUZBVUxUX0ZFRV9OT1RFID0gJ0N1c3RvbWl6YXRpb24gZmVlIChhdXRvLWFkZGVkKSc7XG5jb25zdCBGRUVfTk9URV9DTEFTUyA9ICdmZWUtZ3VhcmQtbm90ZSc7XG5jb25zdCBSRU1PVkFMX01FU1NBR0UgPSAnQ3VzdG9taXphdGlvbiBmZWUgY2Fubm90IGJlIHJlbW92ZWQgZGlyZWN0bHkuIFJlbW92ZSB0aGUgbWFpbiBpdGVtIHRvIHJlbW92ZSBjdXN0b21pemF0aW9uLic7XG5jb25zdCBNVVRBVElPTl9ERUJPVU5DRV9NUyA9IDI1MDtcblxuY29uc3QgZmVlTGluZUl0ZW1JZHMgPSBuZXcgU2V0KCk7XG5cbi8qKlxuICogRmV0Y2hlcyB0aGUgYWN0aXZlIHN0b3JlZnJvbnQgY2FydCB3aXRoIG9wdGlvbnMgZXhwYW5kZWQuXG4gKiBAcmV0dXJucyB7UHJvbWlzZTxPYmplY3R8bnVsbD59XG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRBY3RpdmVDYXJ0KCkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goQ0FSVF9FTkRQT0lOVCwge1xuICAgICAgICBjcmVkZW50aWFsczogJ3NhbWUtb3JpZ2luJyxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgQWNjZXB0OiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignVW5hYmxlIHRvIGxvYWQgY2FydCBkYXRhLicpO1xuICAgIH1cblxuICAgIGNvbnN0IGNhcnRzID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgIHJldHVybiBBcnJheS5pc0FycmF5KGNhcnRzKSAmJiBjYXJ0cy5sZW5ndGggPyBjYXJ0c1swXSA6IG51bGw7XG59XG5cbi8qKlxuICogTm9ybWFsaXplcyBwaHlzaWNhbCBhbmQgZGlnaXRhbCBsaW5lIGl0ZW1zIGludG8gYSBzaW5nbGUgbGlzdC5cbiAqIEBwYXJhbSB7T2JqZWN0fG51bGx9IGNhcnRcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEFsbExpbmVJdGVtcyhjYXJ0KSB7XG4gICAgaWYgKCFjYXJ0IHx8ICFjYXJ0LmxpbmVJdGVtcykge1xuICAgICAgICByZXR1cm4gW107XG4gICAgfVxuXG4gICAgY29uc3QgeyBwaHlzaWNhbEl0ZW1zID0gW10sIGRpZ2l0YWxJdGVtcyA9IFtdIH0gPSBjYXJ0LmxpbmVJdGVtcztcbiAgICByZXR1cm4gWy4uLnBoeXNpY2FsSXRlbXMsIC4uLmRpZ2l0YWxJdGVtc107XG59XG5cbi8qKlxuICogRGV0ZXJtaW5lcyBpZiBhbnkgbWFpbiBwcm9kdWN0IGxpbmUgaXRlbSBoYXMgcG9wdWxhdGVkIGN1c3RvbWl6YXRpb24gb3B0aW9ucy5cbiAqIEBwYXJhbSB7T2JqZWN0fG51bGx9IGNhcnRcbiAqIEByZXR1cm5zIHtib29sZWFufVxuICovXG5leHBvcnQgZnVuY3Rpb24gbmVlZHNGZWUoY2FydCkge1xuICAgIHJldHVybiBnZXRBbGxMaW5lSXRlbXMoY2FydCkuc29tZShpdGVtID0+IHtcbiAgICAgICAgaWYgKGl0ZW0ucHJvZHVjdElkICE9PSBNQUlOX1BST0RVQ1RfSUQgfHwgIUFycmF5LmlzQXJyYXkoaXRlbS5vcHRpb25zKSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGl0ZW0ub3B0aW9ucy5zb21lKG9wdGlvbiA9PiB7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbiB8fCAhb3B0aW9uLm5hbWUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICghQ1VTVE9NSVpBVElPTl9PUFRJT05fTkFNRVMuaW5jbHVkZXMob3B0aW9uLm5hbWUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCB2YWx1ZSA9IHR5cGVvZiBvcHRpb24udmFsdWUgPT09ICdzdHJpbmcnID8gb3B0aW9uLnZhbHVlLnRyaW0oKSA6ICcnO1xuICAgICAgICAgICAgcmV0dXJuIHZhbHVlLmxlbmd0aCA+IDA7XG4gICAgICAgIH0pO1xuICAgIH0pO1xufVxuXG4vKipcbiAqIFRydWUgd2hlbiBhbnkgZmVlIHByb2R1Y3QgbGluZSBpdGVtIGV4aXN0cy5cbiAqIEBwYXJhbSB7T2JqZWN0fG51bGx9IGNhcnRcbiAqIEByZXR1cm5zIHtib29sZWFufVxuICovXG5leHBvcnQgZnVuY3Rpb24gZmVlRXhpc3RzKGNhcnQpIHtcbiAgICByZXR1cm4gZ2V0QWxsTGluZUl0ZW1zKGNhcnQpLnNvbWUoaXRlbSA9PiBpdGVtLnByb2R1Y3RJZCA9PT0gRkVFX1BST0RVQ1RfSUQpO1xufVxuXG4vKipcbiAqIExvY2tzIHRoZSBmZWUgVUk6IGhpZGVzIHJlbW92ZSBidXR0b24sIGRpc2FibGVzIHF0eSwgYWRkcyBoZWxwZXIgbm90ZS5cbiAqIEBwYXJhbSB7T2JqZWN0fG51bGx9IGNhcnRcbiAqIEBwYXJhbSB7SFRNTEVsZW1lbnR8bnVsbH0gY29udGFpbmVyXG4gKiBAcGFyYW0ge3N0cmluZ30gZmVlTm90ZVxuICovXG5leHBvcnQgZnVuY3Rpb24gbG9ja0ZlZVVJKGNhcnQsIGNvbnRhaW5lciwgZmVlTm90ZSA9IERFRkFVTFRfRkVFX05PVEUpIHtcbiAgICBmZWVMaW5lSXRlbUlkcy5jbGVhcigpO1xuXG4gICAgaWYgKCFjYXJ0IHx8ICFjb250YWluZXIpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGZlZUl0ZW1zID0gZ2V0QWxsTGluZUl0ZW1zKGNhcnQpLmZpbHRlcihpdGVtID0+IGl0ZW0ucHJvZHVjdElkID09PSBGRUVfUFJPRFVDVF9JRCk7XG5cbiAgICBmZWVJdGVtcy5mb3JFYWNoKGl0ZW0gPT4ge1xuICAgICAgICBjb25zdCBsaW5lSXRlbUlkID0gU3RyaW5nKGl0ZW0uaWQpO1xuICAgICAgICBmZWVMaW5lSXRlbUlkcy5hZGQobGluZUl0ZW1JZCk7XG5cbiAgICAgICAgY29uc3QgcXR5SW5wdXQgPSBjb250YWluZXIucXVlcnlTZWxlY3RvcihgI3F0eS0ke2xpbmVJdGVtSWR9YCk7XG4gICAgICAgIGxldCByb3cgPSBudWxsO1xuXG4gICAgICAgIGlmIChxdHlJbnB1dCkge1xuICAgICAgICAgICAgcm93ID0gcXR5SW5wdXQuY2xvc2VzdCgnW2RhdGEtaXRlbS1yb3ddJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBmYWxsYmFja05vZGUgPSBjb250YWluZXIucXVlcnlTZWxlY3RvcihgW2RhdGEtY2FydC1pdGVtaWQ9JyR7bGluZUl0ZW1JZH0nXWApO1xuICAgICAgICAgICAgcm93ID0gZmFsbGJhY2tOb2RlID8gZmFsbGJhY2tOb2RlLmNsb3Nlc3QoJ1tkYXRhLWl0ZW0tcm93XScpIDogbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCByZW1vdmVCdXR0b24gPSBjb250YWluZXIucXVlcnlTZWxlY3RvcihgLmNhcnQtcmVtb3ZlW2RhdGEtY2FydC1pdGVtaWQ9JyR7bGluZUl0ZW1JZH0nXWApO1xuICAgICAgICBjb25zdCB1cGRhdGVyQnV0dG9ucyA9IGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yQWxsKGBbZGF0YS1jYXJ0LXVwZGF0ZV1bZGF0YS1jYXJ0LWl0ZW1pZD0nJHtsaW5lSXRlbUlkfSddYCk7XG5cbiAgICAgICAgaWYgKHF0eUlucHV0KSB7XG4gICAgICAgICAgICBxdHlJbnB1dC52YWx1ZSA9IGl0ZW0ucXVhbnRpdHk7XG4gICAgICAgICAgICBxdHlJbnB1dC5zZXRBdHRyaWJ1dGUoJ2Rpc2FibGVkJywgJ2Rpc2FibGVkJyk7XG4gICAgICAgICAgICBxdHlJbnB1dC5jbGFzc0xpc3QuYWRkKCdpcy1kaXNhYmxlZCcpO1xuICAgICAgICB9XG5cbiAgICAgICAgdXBkYXRlckJ1dHRvbnMuZm9yRWFjaChidXR0b24gPT4ge1xuICAgICAgICAgICAgYnV0dG9uLnNldEF0dHJpYnV0ZSgnZGlzYWJsZWQnLCAnZGlzYWJsZWQnKTtcbiAgICAgICAgICAgIGJ1dHRvbi5jbGFzc0xpc3QuYWRkKCdpcy1kaXNhYmxlZCcpO1xuICAgICAgICB9KTtcblxuICAgICAgICBpZiAocmVtb3ZlQnV0dG9uKSB7XG4gICAgICAgICAgICByZW1vdmVCdXR0b24uc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgICAgICAgIHJlbW92ZUJ1dHRvbi5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChyb3cpIHtcbiAgICAgICAgICAgIHJvdy5zZXRBdHRyaWJ1dGUoJ2RhdGEtZmVlLWl0ZW0nLCAndHJ1ZScpO1xuICAgICAgICAgICAgY29uc3Qgbm90ZUhvc3QgPSByb3cucXVlcnlTZWxlY3RvcignLmNhcnQtaXRlbS10aXRsZScpO1xuXG4gICAgICAgICAgICBpZiAobm90ZUhvc3QpIHtcbiAgICAgICAgICAgICAgICBsZXQgbm90ZSA9IG5vdGVIb3N0LnF1ZXJ5U2VsZWN0b3IoYC4ke0ZFRV9OT1RFX0NMQVNTfWApO1xuXG4gICAgICAgICAgICAgICAgaWYgKCFub3RlKSB7XG4gICAgICAgICAgICAgICAgICAgIG5vdGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdwJyk7XG4gICAgICAgICAgICAgICAgICAgIG5vdGUuY2xhc3NOYW1lID0gYGNhcnQtaXRlbS1ub3RlICR7RkVFX05PVEVfQ0xBU1N9YDtcbiAgICAgICAgICAgICAgICAgICAgbm90ZUhvc3QuYXBwZW5kQ2hpbGQobm90ZSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgbm90ZS50ZXh0Q29udGVudCA9IGZlZU5vdGU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IGVkaXRCbG9jayA9IHJvdy5xdWVyeVNlbGVjdG9yKCcuY2FydC1wcmV2aWV3LWxpc3QtZWRpdCcpO1xuICAgICAgICAgICAgaWYgKGVkaXRCbG9jaykge1xuICAgICAgICAgICAgICAgIGVkaXRCbG9jay5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSk7XG59XG5cbi8qKlxuICogRW5zdXJlcyBjYXJ0IGRhdGEgbWF0Y2hlcyBydWxlOiBhZGQvcmVtb3ZlIGZlZSBhcyBuZWVkZWQuXG4gKiBAcGFyYW0ge09iamVjdHxudWxsfSBjYXJ0XG4gKiBAcGFyYW0ge09iamVjdH0gaGVscGVyc1xuICogQHJldHVybnMge1Byb21pc2U8Ym9vbGVhbj59IFRydWUgaWYgbXV0YXRpb24gb2NjdXJyZWRcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGVuc3VyZUZlZUludGVncml0eShjYXJ0LCBoZWxwZXJzID0ge30pIHtcbiAgICBpZiAoIWNhcnQpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IHsgYWRkRmVlSXRlbSA9ICgpID0+IFByb21pc2UucmVzb2x2ZSgpLCByZW1vdmVGZWVJdGVtcyA9ICgpID0+IFByb21pc2UucmVzb2x2ZSgpIH0gPSBoZWxwZXJzO1xuICAgIGNvbnN0IGZlZVJlcXVpcmVkID0gbmVlZHNGZWUoY2FydCk7XG4gICAgY29uc3QgZmVlUHJlc2VudCA9IGZlZUV4aXN0cyhjYXJ0KTtcblxuICAgIGlmIChmZWVSZXF1aXJlZCAmJiAhZmVlUHJlc2VudCkge1xuICAgICAgICBhd2FpdCBhZGRGZWVJdGVtKGNhcnQpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoIWZlZVJlcXVpcmVkICYmIGZlZVByZXNlbnQpIHtcbiAgICAgICAgYXdhaXQgcmVtb3ZlRmVlSXRlbXMoY2FydCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gc2hvd0ZlZUxvY2tlZE1lc3NhZ2UoKSB7XG4gICAgc3dhbC5maXJlKHtcbiAgICAgICAgdGV4dDogUkVNT1ZBTF9NRVNTQUdFLFxuICAgICAgICBpY29uOiAnaW5mbycsXG4gICAgfSk7XG59XG5cbmZ1bmN0aW9uIGdldExpbmVJdGVtSWRGcm9tRWxlbWVudChlbGVtZW50KSB7XG4gICAgaWYgKCFlbGVtZW50KSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIGNvbnN0IGNhcnRJdGVtSWQgPSBlbGVtZW50LmdldEF0dHJpYnV0ZSgnZGF0YS1jYXJ0LWl0ZW1pZCcpO1xuICAgIGlmIChjYXJ0SXRlbUlkKSB7XG4gICAgICAgIHJldHVybiBTdHJpbmcoY2FydEl0ZW1JZCk7XG4gICAgfVxuXG4gICAgY29uc3Qgcm93ID0gZWxlbWVudC5jbG9zZXN0KCdbZGF0YS1pdGVtLXJvd10nKTtcbiAgICBjb25zdCBxdHlJbnB1dCA9IHJvdyA/IHJvdy5xdWVyeVNlbGVjdG9yKCcuY2FydC1pdGVtLXF0eS1pbnB1dFtkYXRhLWNhcnQtaXRlbWlkXScpIDogbnVsbDtcbiAgICByZXR1cm4gcXR5SW5wdXQgPyBTdHJpbmcocXR5SW5wdXQuZ2V0QXR0cmlidXRlKCdkYXRhLWNhcnQtaXRlbWlkJykpIDogbnVsbDtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gaW5pdEZlZUd1YXJkKG9wdGlvbnMgPSB7fSkge1xuICAgIGNvbnN0IGNhcnRDb250ZW50U2VsZWN0b3IgPSBvcHRpb25zLmNhcnRDb250ZW50U2VsZWN0b3IgfHwgJ1tkYXRhLWNhcnQtY29udGVudF0nO1xuICAgIGNvbnN0IGNhcnRDb250ZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihjYXJ0Q29udGVudFNlbGVjdG9yKTtcblxuICAgIGlmICghY2FydENvbnRlbnQpIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuXG4gICAgY29uc3QgZmVlTm90ZSA9IG9wdGlvbnMuZmVlTm90ZVRleHQgfHwgREVGQVVMVF9GRUVfTk9URTtcbiAgICBjb25zdCBvbkNhcnRDaGFuZ2VkID0gdHlwZW9mIG9wdGlvbnMub25DYXJ0Q2hhbmdlZCA9PT0gJ2Z1bmN0aW9uJyA/IG9wdGlvbnMub25DYXJ0Q2hhbmdlZCA6IG51bGw7XG4gICAgbGV0IG11dGF0aW9uVGltZW91dCA9IG51bGw7XG4gICAgbGV0IG11dGF0aW9uSW5GbGlnaHQgPSBmYWxzZTtcbiAgICBsZXQgcmVydW5SZXF1ZXN0ZWQgPSBmYWxzZTtcblxuICAgIGNvbnN0IGhhbmRsZVJlbW92ZUNsaWNrID0gZXZlbnQgPT4ge1xuICAgICAgICBjb25zdCBhY3Rpb25hYmxlID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJy5jYXJ0LXJlbW92ZSwgW2RhdGEtY2FydC1yZW1vdmVdJyk7XG4gICAgICAgIGlmICghYWN0aW9uYWJsZSB8fCAhY2FydENvbnRlbnQuY29udGFpbnMoYWN0aW9uYWJsZSkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGxpbmVJdGVtSWQgPSBnZXRMaW5lSXRlbUlkRnJvbUVsZW1lbnQoYWN0aW9uYWJsZSk7XG5cbiAgICAgICAgaWYgKCFsaW5lSXRlbUlkIHx8ICFmZWVMaW5lSXRlbUlkcy5oYXMobGluZUl0ZW1JZCkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbigpO1xuICAgICAgICBzaG93RmVlTG9ja2VkTWVzc2FnZSgpO1xuICAgIH07XG5cbiAgICBjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IHtcbiAgICAgICAgaWYgKG11dGF0aW9uVGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgbXV0YXRpb25UaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgbXV0YXRpb25UaW1lb3V0ID0gbnVsbDtcbiAgICAgICAgICAgIGF3YWl0IHJ1bkZlZUd1YXJkKCk7XG4gICAgICAgIH0sIE1VVEFUSU9OX0RFQk9VTkNFX01TKTtcbiAgICB9KTtcblxuICAgIGNhcnRDb250ZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgaGFuZGxlUmVtb3ZlQ2xpY2ssIHRydWUpO1xuICAgIG9ic2VydmVyLm9ic2VydmUoY2FydENvbnRlbnQsIHsgY2hpbGRMaXN0OiB0cnVlLCBzdWJ0cmVlOiB0cnVlIH0pO1xuXG4gICAgYXN5bmMgZnVuY3Rpb24gcnVuRmVlR3VhcmQoKSB7XG4gICAgICAgIGlmIChtdXRhdGlvbkluRmxpZ2h0KSB7XG4gICAgICAgICAgICByZXJ1blJlcXVlc3RlZCA9IHRydWU7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgY2FydDtcblxuICAgICAgICB0cnkge1xuICAgICAgICAgICAgY2FydCA9IGF3YWl0IGdldEFjdGl2ZUNhcnQoKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoZXJyb3IpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgbG9ja0ZlZVVJKGNhcnQsIGNhcnRDb250ZW50LCBmZWVOb3RlKTtcblxuICAgICAgICBtdXRhdGlvbkluRmxpZ2h0ID0gdHJ1ZTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IG11dGF0ZWQgPSBhd2FpdCBlbnN1cmVGZWVJbnRlZ3JpdHkoY2FydCwge1xuICAgICAgICAgICAgICAgIGFkZEZlZUl0ZW06IGFzeW5jIGFjdGl2ZUNhcnQgPT4ge1xuICAgICAgICAgICAgICAgICAgICBhd2FpdCBmZXRjaChgL2FwaS9zdG9yZWZyb250L2NhcnRzLyR7YWN0aXZlQ2FydC5pZH0vaXRlbXNgLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWRlbnRpYWxzOiAnc2FtZS1vcmlnaW4nLFxuICAgICAgICAgICAgICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIEFjY2VwdDogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVfaXRlbXM6IFt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfaWQ6IEZFRV9QUk9EVUNUX0lELFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWFudGl0eTogMSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XSxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAob25DYXJ0Q2hhbmdlZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25DYXJ0Q2hhbmdlZCgpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICByZW1vdmVGZWVJdGVtczogYXN5bmMgYWN0aXZlQ2FydCA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGZlZUl0ZW1zID0gZ2V0QWxsTGluZUl0ZW1zKGFjdGl2ZUNhcnQpLmZpbHRlcihpdGVtID0+IGl0ZW0ucHJvZHVjdElkID09PSBGRUVfUFJPRFVDVF9JRCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGxpbmVJdGVtSWRzID0gZmVlSXRlbXMubWFwKGl0ZW0gPT4gaXRlbS5pZCk7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKCFsaW5lSXRlbUlkcy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGF3YWl0IGZldGNoKGAvYXBpL3N0b3JlZnJvbnQvY2FydHMvJHthY3RpdmVDYXJ0LmlkfS9pdGVtc2AsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1ldGhvZDogJ0RFTEVURScsXG4gICAgICAgICAgICAgICAgICAgICAgICBjcmVkZW50aWFsczogJ3NhbWUtb3JpZ2luJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBBY2NlcHQ6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lX2l0ZW1faWRzOiBsaW5lSXRlbUlkcyxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAob25DYXJ0Q2hhbmdlZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25DYXJ0Q2hhbmdlZCh0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpbmRvdy5sb2NhdGlvbi5yZWxvYWQoKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgaWYgKCFtdXRhdGVkKSB7XG4gICAgICAgICAgICAgICAgbXV0YXRpb25JbkZsaWdodCA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoZXJyb3IpO1xuICAgICAgICB9XG5cbiAgICAgICAgbXV0YXRpb25JbkZsaWdodCA9IGZhbHNlO1xuXG4gICAgICAgIGlmIChyZXJ1blJlcXVlc3RlZCkge1xuICAgICAgICAgICAgcmVydW5SZXF1ZXN0ZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIHdpbmRvdy5zZXRUaW1lb3V0KHJ1bkZlZUd1YXJkLCBNVVRBVElPTl9ERUJPVU5DRV9NUyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBJbml0aWFsIHJ1blxuICAgIHJ1bkZlZUd1YXJkKCk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgICByZWZyZXNoOiBydW5GZWVHdWFyZCxcbiAgICAgICAgZGVzdHJveSgpIHtcbiAgICAgICAgICAgIGNhcnRDb250ZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgaGFuZGxlUmVtb3ZlQ2xpY2ssIHRydWUpO1xuICAgICAgICAgICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpO1xuICAgICAgICB9LFxuICAgIH07XG59XG4iLCJpbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSAnLi9wYWdlLW1hbmFnZXInO1xuaW1wb3J0IHsgYmluZCwgZGVib3VuY2UgfSBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IGNoZWNrSXNHaWZ0Q2VydFZhbGlkIGZyb20gJy4vY29tbW9uL2dpZnQtY2VydGlmaWNhdGUtdmFsaWRhdG9yJztcbmltcG9ydCB7IGNyZWF0ZVRyYW5zbGF0aW9uRGljdGlvbmFyeSB9IGZyb20gJy4vY29tbW9uL3V0aWxzL3RyYW5zbGF0aW9ucy11dGlscyc7XG5pbXBvcnQgdXRpbHMgZnJvbSAnQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHMnO1xuaW1wb3J0IFNoaXBwaW5nRXN0aW1hdG9yIGZyb20gJy4vY2FydC9zaGlwcGluZy1lc3RpbWF0b3InO1xuaW1wb3J0IHsgZGVmYXVsdE1vZGFsLCBNb2RhbEV2ZW50cyB9IGZyb20gJy4vZ2xvYmFsL21vZGFsJztcbmltcG9ydCBzd2FsIGZyb20gJy4vZ2xvYmFsL3N3ZWV0LWFsZXJ0JztcbmltcG9ydCBDYXJ0SXRlbURldGFpbHMgZnJvbSAnLi9jb21tb24vY2FydC1pdGVtLWRldGFpbHMnO1xuaW1wb3J0IGluaXRGZWVHdWFyZCBmcm9tICcuLi9jdXN0b20vZmVlLWd1YXJkJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2FydCBleHRlbmRzIFBhZ2VNYW5hZ2VyIHtcbiAgICBvblJlYWR5KCkge1xuICAgICAgICB0aGlzLiRtb2RhbCA9IG51bGw7XG4gICAgICAgIHRoaXMuJGNhcnRQYWdlQ29udGVudCA9ICQoJ1tkYXRhLWNhcnRdJyk7XG4gICAgICAgIHRoaXMuJGNhcnRDb250ZW50ID0gJCgnW2RhdGEtY2FydC1jb250ZW50XScpO1xuICAgICAgICB0aGlzLiRjYXJ0TWVzc2FnZXMgPSAkKCdbZGF0YS1jYXJ0LXN0YXR1c10nKTtcbiAgICAgICAgdGhpcy4kY2FydFRvdGFscyA9ICQoJ1tkYXRhLWNhcnQtdG90YWxzXScpO1xuICAgICAgICB0aGlzLiRjYXJ0QWRkaXRpb25hbENoZWNrb3V0QnRucyA9ICQoJ1tkYXRhLWNhcnQtYWRkaXRpb25hbC1jaGVja291dC1idXR0b25zXScpO1xuICAgICAgICB0aGlzLiRvdmVybGF5ID0gJCgnW2RhdGEtY2FydF0gLmxvYWRpbmdPdmVybGF5JylcbiAgICAgICAgICAgIC5oaWRlKCk7IC8vIFRPRE86IHRlbXBvcmFyeSB1bnRpbCByb3BlciBwdWxscyBpbiBoaXMgY2FydCBjb21wb25lbnRzXG4gICAgICAgIHRoaXMuJGFjdGl2ZUNhcnRJdGVtSWQgPSBudWxsO1xuICAgICAgICB0aGlzLiRhY3RpdmVDYXJ0SXRlbUJ0bkFjdGlvbiA9IG51bGw7XG4gICAgICAgIHRoaXMuZmVlR3VhcmQgPSBpbml0RmVlR3VhcmQoe1xuICAgICAgICAgICAgY2FydENvbnRlbnRTZWxlY3RvcjogJ1tkYXRhLWNhcnQtY29udGVudF0nLFxuICAgICAgICAgICAgb25DYXJ0Q2hhbmdlZDogKHJlbW92ZSkgPT4gdGhpcy5yZWZyZXNoQ29udGVudChyZW1vdmUpLFxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnNldEFwcGxlUGF5U3VwcG9ydCgpO1xuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB9XG5cbiAgICBzZXRBcHBsZVBheVN1cHBvcnQoKSB7XG4gICAgICAgIGlmICh3aW5kb3cuQXBwbGVQYXlTZXNzaW9uKSB7XG4gICAgICAgICAgICB0aGlzLiRjYXJ0UGFnZUNvbnRlbnQuYWRkQ2xhc3MoJ2FwcGxlLXBheS1zdXBwb3J0ZWQnKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNhcnRVcGRhdGUoJHRhcmdldCkge1xuICAgICAgICBjb25zdCBpdGVtSWQgPSAkdGFyZ2V0LmRhdGEoJ2NhcnRJdGVtaWQnKTtcbiAgICAgICAgdGhpcy4kYWN0aXZlQ2FydEl0ZW1JZCA9IGl0ZW1JZDtcbiAgICAgICAgdGhpcy4kYWN0aXZlQ2FydEl0ZW1CdG5BY3Rpb24gPSAkdGFyZ2V0LmRhdGEoJ2FjdGlvbicpO1xuXG4gICAgICAgIGNvbnN0ICRlbCA9ICQoYCNxdHktJHtpdGVtSWR9YCk7XG4gICAgICAgIGNvbnN0IG9sZFF0eSA9IHBhcnNlSW50KCRlbC52YWwoKSwgMTApO1xuICAgICAgICBjb25zdCBtYXhRdHkgPSBwYXJzZUludCgkZWwuZGF0YSgncXVhbnRpdHlNYXgnKSwgMTApO1xuICAgICAgICBjb25zdCBtaW5RdHkgPSBwYXJzZUludCgkZWwuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICBjb25zdCBtaW5FcnJvciA9ICRlbC5kYXRhKCdxdWFudGl0eU1pbkVycm9yJyk7XG4gICAgICAgIGNvbnN0IG1heEVycm9yID0gJGVsLmRhdGEoJ3F1YW50aXR5TWF4RXJyb3InKTtcbiAgICAgICAgY29uc3QgbmV3UXR5ID0gJHRhcmdldC5kYXRhKCdhY3Rpb24nKSA9PT0gJ2luYycgPyBvbGRRdHkgKyAxIDogb2xkUXR5IC0gMTtcbiAgICAgICAgLy8gRG9lcyBub3QgcXVhbGl0eSBmb3IgbWluL21heCBxdWFudGl0eVxuICAgICAgICBpZiAobmV3UXR5IDwgbWluUXR5KSB7XG4gICAgICAgICAgICByZXR1cm4gc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICB0ZXh0OiBtaW5FcnJvcixcbiAgICAgICAgICAgICAgICBpY29uOiAnZXJyb3InLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSBpZiAobWF4UXR5ID4gMCAmJiBuZXdRdHkgPiBtYXhRdHkpIHtcbiAgICAgICAgICAgIHJldHVybiBzd2FsLmZpcmUoe1xuICAgICAgICAgICAgICAgIHRleHQ6IG1heEVycm9yLFxuICAgICAgICAgICAgICAgIGljb246ICdlcnJvcicsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xuXG4gICAgICAgIHV0aWxzLmFwaS5jYXJ0Lml0ZW1VcGRhdGUoaXRlbUlkLCBuZXdRdHksIChlcnIsIHJlc3BvbnNlKSA9PiB7XG4gICAgICAgICAgICB0aGlzLiRvdmVybGF5LmhpZGUoKTtcblxuICAgICAgICAgICAgaWYgKHJlc3BvbnNlLmRhdGEuc3RhdHVzID09PSAnc3VjY2VlZCcpIHtcbiAgICAgICAgICAgICAgICAvLyBpZiB0aGUgcXVhbnRpdHkgaXMgY2hhbmdlZCBcIjFcIiBmcm9tIFwiMFwiLCB3ZSBoYXZlIHRvIHJlbW92ZSB0aGUgcm93LlxuICAgICAgICAgICAgICAgIGNvbnN0IHJlbW92ZSA9IChuZXdRdHkgPT09IDApO1xuXG4gICAgICAgICAgICAgICAgdGhpcy5yZWZyZXNoQ29udGVudChyZW1vdmUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkZWwudmFsKG9sZFF0eSk7XG4gICAgICAgICAgICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dDogcmVzcG9uc2UuZGF0YS5lcnJvcnMuam9pbignXFxuJyksXG4gICAgICAgICAgICAgICAgICAgIGljb246ICdlcnJvcicsXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGNhcnRVcGRhdGVRdHlUZXh0Q2hhbmdlKCR0YXJnZXQsIHByZVZhbCA9IG51bGwpIHtcbiAgICAgICAgY29uc3QgaXRlbUlkID0gJHRhcmdldC5kYXRhKCdjYXJ0SXRlbWlkJyk7XG4gICAgICAgIGNvbnN0ICRlbCA9ICQoYCNxdHktJHtpdGVtSWR9YCk7XG4gICAgICAgIGNvbnN0IG1heFF0eSA9IHBhcnNlSW50KCRlbC5kYXRhKCdxdWFudGl0eU1heCcpLCAxMCk7XG4gICAgICAgIGNvbnN0IG1pblF0eSA9IHBhcnNlSW50KCRlbC5kYXRhKCdxdWFudGl0eU1pbicpLCAxMCk7XG4gICAgICAgIGNvbnN0IG9sZFF0eSA9IHByZVZhbCAhPT0gbnVsbCA/IHByZVZhbCA6IG1pblF0eTtcbiAgICAgICAgY29uc3QgbWluRXJyb3IgPSAkZWwuZGF0YSgncXVhbnRpdHlNaW5FcnJvcicpO1xuICAgICAgICBjb25zdCBtYXhFcnJvciA9ICRlbC5kYXRhKCdxdWFudGl0eU1heEVycm9yJyk7XG4gICAgICAgIGNvbnN0IG5ld1F0eSA9IHBhcnNlSW50KE51bWJlcigkZWwudmFsKCkpLCAxMCk7XG4gICAgICAgIGxldCBpbnZhbGlkRW50cnk7XG5cbiAgICAgICAgLy8gRG9lcyBub3QgcXVhbGl0eSBmb3IgbWluL21heCBxdWFudGl0eVxuICAgICAgICBpZiAoIW5ld1F0eSkge1xuICAgICAgICAgICAgaW52YWxpZEVudHJ5ID0gJGVsLnZhbCgpO1xuICAgICAgICAgICAgJGVsLnZhbChvbGRRdHkpO1xuICAgICAgICAgICAgcmV0dXJuIHN3YWwuZmlyZSh7XG4gICAgICAgICAgICAgICAgdGV4dDogdGhpcy5jb250ZXh0LmludmFsaWRFbnRyeU1lc3NhZ2UucmVwbGFjZSgnW0VOVFJZXScsIGludmFsaWRFbnRyeSksXG4gICAgICAgICAgICAgICAgaWNvbjogJ2Vycm9yJyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKG5ld1F0eSA8IG1pblF0eSkge1xuICAgICAgICAgICAgJGVsLnZhbChvbGRRdHkpO1xuICAgICAgICAgICAgcmV0dXJuIHN3YWwuZmlyZSh7XG4gICAgICAgICAgICAgICAgdGV4dDogbWluRXJyb3IsXG4gICAgICAgICAgICAgICAgaWNvbjogJ2Vycm9yJyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKG1heFF0eSA+IDAgJiYgbmV3UXR5ID4gbWF4UXR5KSB7XG4gICAgICAgICAgICAkZWwudmFsKG9sZFF0eSk7XG4gICAgICAgICAgICByZXR1cm4gc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICB0ZXh0OiBtYXhFcnJvcixcbiAgICAgICAgICAgICAgICBpY29uOiAnZXJyb3InLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLiRvdmVybGF5LnNob3coKTtcbiAgICAgICAgdXRpbHMuYXBpLmNhcnQuaXRlbVVwZGF0ZShpdGVtSWQsIG5ld1F0eSwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuaGlkZSgpO1xuXG4gICAgICAgICAgICBpZiAocmVzcG9uc2UuZGF0YS5zdGF0dXMgPT09ICdzdWNjZWVkJykge1xuICAgICAgICAgICAgICAgIC8vIGlmIHRoZSBxdWFudGl0eSBpcyBjaGFuZ2VkIFwiMVwiIGZyb20gXCIwXCIsIHdlIGhhdmUgdG8gcmVtb3ZlIHRoZSByb3cuXG4gICAgICAgICAgICAgICAgY29uc3QgcmVtb3ZlID0gKG5ld1F0eSA9PT0gMCk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLnJlZnJlc2hDb250ZW50KHJlbW92ZSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICRlbC52YWwob2xkUXR5KTtcbiAgICAgICAgICAgICAgICBzd2FsLmZpcmUoe1xuICAgICAgICAgICAgICAgICAgICB0ZXh0OiByZXNwb25zZS5kYXRhLmVycm9ycy5qb2luKCdcXG4nKSxcbiAgICAgICAgICAgICAgICAgICAgaWNvbjogJ2Vycm9yJyxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgY2FydFJlbW92ZUl0ZW0oaXRlbUlkKSB7XG4gICAgICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xuICAgICAgICB1dGlscy5hcGkuY2FydC5pdGVtUmVtb3ZlKGl0ZW1JZCwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGlmIChyZXNwb25zZS5kYXRhLnN0YXR1cyA9PT0gJ3N1Y2NlZWQnKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5yZWZyZXNoQ29udGVudCh0cnVlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dDogcmVzcG9uc2UuZGF0YS5lcnJvcnMuam9pbignXFxuJyksXG4gICAgICAgICAgICAgICAgICAgIGljb246ICdlcnJvcicsXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGNhcnRFZGl0T3B0aW9ucyhpdGVtSWQsIHByb2R1Y3RJZCkge1xuICAgICAgICBjb25zdCBjb250ZXh0ID0geyBwcm9kdWN0Rm9yQ2hhbmdlSWQ6IHByb2R1Y3RJZCwgLi4udGhpcy5jb250ZXh0IH07XG4gICAgICAgIGNvbnN0IG1vZGFsID0gZGVmYXVsdE1vZGFsKCk7XG5cbiAgICAgICAgaWYgKHRoaXMuJG1vZGFsID09PSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLiRtb2RhbCA9ICQoJyNtb2RhbCcpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IHtcbiAgICAgICAgICAgIHRlbXBsYXRlOiAnY2FydC9tb2RhbHMvY29uZmlndXJlLXByb2R1Y3QnLFxuICAgICAgICB9O1xuXG4gICAgICAgIG1vZGFsLm9wZW4oKTtcbiAgICAgICAgdGhpcy4kbW9kYWwuZmluZCgnLm1vZGFsLWNvbnRlbnQnKS5hZGRDbGFzcygnaGlkZS1jb250ZW50Jyk7XG5cbiAgICAgICAgdXRpbHMuYXBpLnByb2R1Y3RBdHRyaWJ1dGVzLmNvbmZpZ3VyZUluQ2FydChpdGVtSWQsIG9wdGlvbnMsIChlcnIsIHJlc3BvbnNlKSA9PiB7XG4gICAgICAgICAgICBtb2RhbC51cGRhdGVDb250ZW50KHJlc3BvbnNlLmNvbnRlbnQpO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uQ2hhbmdlSGFuZGxlciA9ICgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNDb250YWluZXIgPSAkKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZXMtd3JhcHBlcl0nLCB0aGlzLiRtb2RhbCk7XG4gICAgICAgICAgICAgICAgY29uc3QgbW9kYWxCb2R5UmVzZXJ2ZWRIZWlnaHQgPSAkcHJvZHVjdE9wdGlvbnNDb250YWluZXIub3V0ZXJIZWlnaHQoKTtcblxuICAgICAgICAgICAgICAgIGlmICgkcHJvZHVjdE9wdGlvbnNDb250YWluZXIubGVuZ3RoICYmIG1vZGFsQm9keVJlc2VydmVkSGVpZ2h0KSB7XG4gICAgICAgICAgICAgICAgICAgICRwcm9kdWN0T3B0aW9uc0NvbnRhaW5lci5jc3MoJ2hlaWdodCcsIG1vZGFsQm9keVJlc2VydmVkSGVpZ2h0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpZiAodGhpcy4kbW9kYWwuaGFzQ2xhc3MoJ29wZW4nKSkge1xuICAgICAgICAgICAgICAgIG9wdGlvbkNoYW5nZUhhbmRsZXIoKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy4kbW9kYWwub25lKE1vZGFsRXZlbnRzLm9wZW5lZCwgb3B0aW9uQ2hhbmdlSGFuZGxlcik7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMucHJvZHVjdERldGFpbHMgPSBuZXcgQ2FydEl0ZW1EZXRhaWxzKHRoaXMuJG1vZGFsLCBjb250ZXh0KTtcblxuICAgICAgICAgICAgdGhpcy5iaW5kR2lmdFdyYXBwaW5nRm9ybSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICB1dGlscy5ob29rcy5vbigncHJvZHVjdC1vcHRpb24tY2hhbmdlJywgKGV2ZW50LCBjdXJyZW50VGFyZ2V0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZm9ybSA9ICQoY3VycmVudFRhcmdldCkuZmluZCgnZm9ybScpO1xuICAgICAgICAgICAgY29uc3QgJHN1Ym1pdCA9ICQoJ2lucHV0LmJ1dHRvbicsICRmb3JtKTtcbiAgICAgICAgICAgIGNvbnN0ICRtZXNzYWdlQm94ID0gJCgnLmFsZXJ0TWVzc2FnZUJveCcpO1xuXG4gICAgICAgICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksIChlcnIsIHJlc3VsdCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IGRhdGEgPSByZXN1bHQuZGF0YSB8fCB7fTtcblxuICAgICAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ6IGVycixcbiAgICAgICAgICAgICAgICAgICAgICAgIGljb246ICdlcnJvcicsXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKGRhdGEucHVyY2hhc2luZ19tZXNzYWdlKSB7XG4gICAgICAgICAgICAgICAgICAgICQoJ3AuYWxlcnRCb3gtbWVzc2FnZScsICRtZXNzYWdlQm94KS50ZXh0KGRhdGEucHVyY2hhc2luZ19tZXNzYWdlKTtcbiAgICAgICAgICAgICAgICAgICAgJHN1Ym1pdC5wcm9wKCdkaXNhYmxlZCcsIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICAkbWVzc2FnZUJveC5zaG93KCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgJHN1Ym1pdC5wcm9wKCdkaXNhYmxlZCcsIGZhbHNlKTtcbiAgICAgICAgICAgICAgICAgICAgJG1lc3NhZ2VCb3guaGlkZSgpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmICghZGF0YS5wdXJjaGFzYWJsZSB8fCAhZGF0YS5pbnN0b2NrKSB7XG4gICAgICAgICAgICAgICAgICAgICRzdWJtaXQucHJvcCgnZGlzYWJsZWQnLCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAkc3VibWl0LnByb3AoJ2Rpc2FibGVkJywgZmFsc2UpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICByZWZyZXNoQ29udGVudChyZW1vdmUpIHtcbiAgICAgICAgY29uc3QgJGNhcnRJdGVtc1Jvd3MgPSAkKCdbZGF0YS1pdGVtLXJvd10nLCB0aGlzLiRjYXJ0Q29udGVudCk7XG4gICAgICAgIGNvbnN0ICRjYXJ0UGFnZVRpdGxlID0gJCgnW2RhdGEtY2FydC1wYWdlLXRpdGxlXScpO1xuICAgICAgICBjb25zdCBvcHRpb25zID0ge1xuICAgICAgICAgICAgdGVtcGxhdGU6IHtcbiAgICAgICAgICAgICAgICBjb250ZW50OiAnY2FydC9jb250ZW50JyxcbiAgICAgICAgICAgICAgICB0b3RhbHM6ICdjYXJ0L3RvdGFscycsXG4gICAgICAgICAgICAgICAgcGFnZVRpdGxlOiAnY2FydC9wYWdlLXRpdGxlJyxcbiAgICAgICAgICAgICAgICBzdGF0dXNNZXNzYWdlczogJ2NhcnQvc3RhdHVzLW1lc3NhZ2VzJyxcbiAgICAgICAgICAgICAgICBhZGRpdGlvbmFsQ2hlY2tvdXRCdXR0b25zOiAnY2FydC9hZGRpdGlvbmFsLWNoZWNrb3V0LWJ1dHRvbnMnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcblxuICAgICAgICB0aGlzLiRvdmVybGF5LnNob3coKTtcblxuICAgICAgICAvLyBSZW1vdmUgbGFzdCBpdGVtIGZyb20gY2FydD8gUmVsb2FkXG4gICAgICAgIGlmIChyZW1vdmUgJiYgJGNhcnRJdGVtc1Jvd3MubGVuZ3RoID09PSAxKSB7XG4gICAgICAgICAgICByZXR1cm4gd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgdXRpbHMuYXBpLmNhcnQuZ2V0Q29udGVudChvcHRpb25zLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgdGhpcy4kY2FydENvbnRlbnQuaHRtbChyZXNwb25zZS5jb250ZW50KTtcbiAgICAgICAgICAgIHRoaXMuJGNhcnRUb3RhbHMuaHRtbChyZXNwb25zZS50b3RhbHMpO1xuICAgICAgICAgICAgdGhpcy4kY2FydE1lc3NhZ2VzLmh0bWwocmVzcG9uc2Uuc3RhdHVzTWVzc2FnZXMpO1xuICAgICAgICAgICAgdGhpcy4kY2FydEFkZGl0aW9uYWxDaGVja291dEJ0bnMuaHRtbChyZXNwb25zZS5hZGRpdGlvbmFsQ2hlY2tvdXRCdXR0b25zKTtcblxuICAgICAgICAgICAgJGNhcnRQYWdlVGl0bGUucmVwbGFjZVdpdGgocmVzcG9uc2UucGFnZVRpdGxlKTtcbiAgICAgICAgICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgICAgICAgICAgdGhpcy4kb3ZlcmxheS5oaWRlKCk7XG5cbiAgICAgICAgICAgIGNvbnN0IHF1YW50aXR5ID0gJCgnW2RhdGEtY2FydC1xdWFudGl0eV0nLCB0aGlzLiRjYXJ0Q29udGVudCkuZGF0YSgnY2FydFF1YW50aXR5JykgfHwgMDtcblxuICAgICAgICAgICAgJCgnYm9keScpLnRyaWdnZXIoJ2NhcnQtcXVhbnRpdHktdXBkYXRlJywgcXVhbnRpdHkpO1xuXG4gICAgICAgICAgICAkKGBbZGF0YS1jYXJ0LWl0ZW1pZD0nJHt0aGlzLiRhY3RpdmVDYXJ0SXRlbUlkfSddYCwgdGhpcy4kY2FydENvbnRlbnQpXG4gICAgICAgICAgICAgICAgLmZpbHRlcihgW2RhdGEtYWN0aW9uPScke3RoaXMuJGFjdGl2ZUNhcnRJdGVtQnRuQWN0aW9ufSddYClcbiAgICAgICAgICAgICAgICAudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYmluZENhcnRFdmVudHMoKSB7XG4gICAgICAgIGNvbnN0IGRlYm91bmNlVGltZW91dCA9IDQwMDtcbiAgICAgICAgY29uc3QgY2FydFVwZGF0ZSA9IGJpbmQoZGVib3VuY2UodGhpcy5jYXJ0VXBkYXRlLCBkZWJvdW5jZVRpbWVvdXQpLCB0aGlzKTtcbiAgICAgICAgY29uc3QgY2FydFVwZGF0ZVF0eVRleHRDaGFuZ2UgPSBiaW5kKGRlYm91bmNlKHRoaXMuY2FydFVwZGF0ZVF0eVRleHRDaGFuZ2UsIGRlYm91bmNlVGltZW91dCksIHRoaXMpO1xuICAgICAgICBjb25zdCBjYXJ0UmVtb3ZlSXRlbSA9IGJpbmQoZGVib3VuY2UodGhpcy5jYXJ0UmVtb3ZlSXRlbSwgZGVib3VuY2VUaW1lb3V0KSwgdGhpcyk7XG4gICAgICAgIGxldCBwcmVWYWw7XG5cbiAgICAgICAgLy8gY2FydCB1cGRhdGVcbiAgICAgICAgJCgnW2RhdGEtY2FydC11cGRhdGVdJywgdGhpcy4kY2FydENvbnRlbnQpLm9uKCdjbGljaycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICR0YXJnZXQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuXG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICAgICAvLyB1cGRhdGUgY2FydCBxdWFudGl0eVxuICAgICAgICAgICAgY2FydFVwZGF0ZSgkdGFyZ2V0KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gY2FydCBxdHkgbWFudWFsbHkgdXBkYXRlc1xuICAgICAgICAkKCcuY2FydC1pdGVtLXF0eS1pbnB1dCcsIHRoaXMuJGNhcnRDb250ZW50KS5vbignZm9jdXMnLCBmdW5jdGlvbiBvblF0eUZvY3VzKCkge1xuICAgICAgICAgICAgcHJlVmFsID0gdGhpcy52YWx1ZTtcbiAgICAgICAgfSkuY2hhbmdlKGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICR0YXJnZXQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgICAgLy8gdXBkYXRlIGNhcnQgcXVhbnRpdHlcbiAgICAgICAgICAgIGNhcnRVcGRhdGVRdHlUZXh0Q2hhbmdlKCR0YXJnZXQsIHByZVZhbCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgICQoJy5jYXJ0LXJlbW92ZScsIHRoaXMuJGNhcnRDb250ZW50KS5vbignY2xpY2snLCBldmVudCA9PiB7XG4gICAgICAgICAgICBjb25zdCBpdGVtSWQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoJ2NhcnRJdGVtaWQnKTtcbiAgICAgICAgICAgIGNvbnN0IHN0cmluZyA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YSgnY29uZmlybURlbGV0ZScpO1xuICAgICAgICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICB0ZXh0OiBzdHJpbmcsXG4gICAgICAgICAgICAgICAgaWNvbjogJ3dhcm5pbmcnLFxuICAgICAgICAgICAgICAgIHNob3dDYW5jZWxCdXR0b246IHRydWUsXG4gICAgICAgICAgICAgICAgY2FuY2VsQnV0dG9uVGV4dDogdGhpcy5jb250ZXh0LmNhbmNlbEJ1dHRvblRleHQsXG4gICAgICAgICAgICB9KS50aGVuKChyZXN1bHQpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAocmVzdWx0LnZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIHJlbW92ZSBpdGVtIGZyb20gY2FydFxuICAgICAgICAgICAgICAgICAgICBjYXJ0UmVtb3ZlSXRlbShpdGVtSWQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgJCgnW2RhdGEtaXRlbS1lZGl0XScsIHRoaXMuJGNhcnRDb250ZW50KS5vbignY2xpY2snLCBldmVudCA9PiB7XG4gICAgICAgICAgICBjb25zdCBpdGVtSWQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoJ2l0ZW1FZGl0Jyk7XG4gICAgICAgICAgICBjb25zdCBwcm9kdWN0SWQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoJ3Byb2R1Y3RJZCcpO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIC8vIGVkaXQgaXRlbSBpbiBjYXJ0XG4gICAgICAgICAgICB0aGlzLmNhcnRFZGl0T3B0aW9ucyhpdGVtSWQsIHByb2R1Y3RJZCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGJpbmRQcm9tb0NvZGVFdmVudHMoKSB7XG4gICAgICAgIGNvbnN0ICRjb3Vwb25Db250YWluZXIgPSAkKCcuY291cG9uLWNvZGUnKTtcbiAgICAgICAgY29uc3QgJGNvdXBvbkZvcm0gPSAkKCcuY291cG9uLWZvcm0nKTtcbiAgICAgICAgY29uc3QgJGNvZGVJbnB1dCA9ICQoJ1tuYW1lPVwiY291cG9uY29kZVwiXScsICRjb3Vwb25Gb3JtKTtcblxuICAgICAgICAkKCcuY291cG9uLWNvZGUtYWRkJykub24oJ2NsaWNrJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgICAgJChldmVudC5jdXJyZW50VGFyZ2V0KS5oaWRlKCk7XG4gICAgICAgICAgICAkY291cG9uQ29udGFpbmVyLnNob3coKTtcbiAgICAgICAgICAgICQoJy5jb3Vwb24tY29kZS1jYW5jZWwnKS5zaG93KCk7XG4gICAgICAgICAgICAkY29kZUlucHV0LnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgICQoJy5jb3Vwb24tY29kZS1jYW5jZWwnKS5vbignY2xpY2snLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICAgICAkY291cG9uQ29udGFpbmVyLmhpZGUoKTtcbiAgICAgICAgICAgICQoJy5jb3Vwb24tY29kZS1jYW5jZWwnKS5oaWRlKCk7XG4gICAgICAgICAgICAkKCcuY291cG9uLWNvZGUtYWRkJykuc2hvdygpO1xuICAgICAgICB9KTtcblxuICAgICAgICAkY291cG9uRm9ybS5vbignc3VibWl0JywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgY29uc3QgY29kZSA9ICRjb2RlSW5wdXQudmFsKCk7XG5cbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgICAgIC8vIEVtcHR5IGNvZGVcbiAgICAgICAgICAgIGlmICghY29kZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBzd2FsLmZpcmUoe1xuICAgICAgICAgICAgICAgICAgICB0ZXh0OiAkY29kZUlucHV0LmRhdGEoJ2Vycm9yJyksXG4gICAgICAgICAgICAgICAgICAgIGljb246ICdlcnJvcicsXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHV0aWxzLmFwaS5jYXJ0LmFwcGx5Q29kZShjb2RlLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChyZXNwb25zZS5kYXRhLnN0YXR1cyA9PT0gJ3N1Y2Nlc3MnKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVmcmVzaENvbnRlbnQoKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBzd2FsLmZpcmUoe1xuICAgICAgICAgICAgICAgICAgICAgICAgaHRtbDogcmVzcG9uc2UuZGF0YS5lcnJvcnMuam9pbignXFxuJyksXG4gICAgICAgICAgICAgICAgICAgICAgICBpY29uOiAnZXJyb3InLFxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYmluZEdpZnRDZXJ0aWZpY2F0ZUV2ZW50cygpIHtcbiAgICAgICAgY29uc3QgJGNlcnRDb250YWluZXIgPSAkKCcuZ2lmdC1jZXJ0aWZpY2F0ZS1jb2RlJyk7XG4gICAgICAgIGNvbnN0ICRjZXJ0Rm9ybSA9ICQoJy5jYXJ0LWdpZnQtY2VydGlmaWNhdGUtZm9ybScpO1xuICAgICAgICBjb25zdCAkY2VydElucHV0ID0gJCgnW25hbWU9XCJjZXJ0Y29kZVwiXScsICRjZXJ0Rm9ybSk7XG5cbiAgICAgICAgJCgnLmdpZnQtY2VydGlmaWNhdGUtYWRkJykub24oJ2NsaWNrJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICQoZXZlbnQuY3VycmVudFRhcmdldCkudG9nZ2xlKCk7XG4gICAgICAgICAgICAkY2VydENvbnRhaW5lci50b2dnbGUoKTtcbiAgICAgICAgICAgICQoJy5naWZ0LWNlcnRpZmljYXRlLWNhbmNlbCcpLnRvZ2dsZSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICAkKCcuZ2lmdC1jZXJ0aWZpY2F0ZS1jYW5jZWwnKS5vbignY2xpY2snLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgJGNlcnRDb250YWluZXIudG9nZ2xlKCk7XG4gICAgICAgICAgICAkKCcuZ2lmdC1jZXJ0aWZpY2F0ZS1hZGQnKS50b2dnbGUoKTtcbiAgICAgICAgICAgICQoJy5naWZ0LWNlcnRpZmljYXRlLWNhbmNlbCcpLnRvZ2dsZSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICAkY2VydEZvcm0ub24oJ3N1Ym1pdCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGNvZGUgPSAkY2VydElucHV0LnZhbCgpO1xuXG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICAgICBpZiAoIWNoZWNrSXNHaWZ0Q2VydFZhbGlkKGNvZGUpKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdmFsaWRhdGlvbkRpY3Rpb25hcnkgPSBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkodGhpcy5jb250ZXh0KTtcbiAgICAgICAgICAgICAgICByZXR1cm4gc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dDogdmFsaWRhdGlvbkRpY3Rpb25hcnkuaW52YWxpZF9naWZ0X2NlcnRpZmljYXRlLFxuICAgICAgICAgICAgICAgICAgICBpY29uOiAnZXJyb3InLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB1dGlscy5hcGkuY2FydC5hcHBseUdpZnRDZXJ0aWZpY2F0ZShjb2RlLCAoZXJyLCByZXNwKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHJlc3AuZGF0YS5zdGF0dXMgPT09ICdzdWNjZXNzJykge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlZnJlc2hDb250ZW50KCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGh0bWw6IHJlc3AuZGF0YS5lcnJvcnMuam9pbignXFxuJyksXG4gICAgICAgICAgICAgICAgICAgICAgICBpY29uOiAnZXJyb3InLFxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYmluZEdpZnRXcmFwcGluZ0V2ZW50cygpIHtcbiAgICAgICAgY29uc3QgbW9kYWwgPSBkZWZhdWx0TW9kYWwoKTtcblxuICAgICAgICAkKCdbZGF0YS1pdGVtLWdpZnR3cmFwXScpLm9uKCdjbGljaycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGl0ZW1JZCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YSgnaXRlbUdpZnR3cmFwJyk7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25zID0ge1xuICAgICAgICAgICAgICAgIHRlbXBsYXRlOiAnY2FydC9tb2RhbHMvZ2lmdC13cmFwcGluZy1mb3JtJyxcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgICAgIG1vZGFsLm9wZW4oKTtcblxuICAgICAgICAgICAgdXRpbHMuYXBpLmNhcnQuZ2V0SXRlbUdpZnRXcmFwcGluZ09wdGlvbnMoaXRlbUlkLCBvcHRpb25zLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgICAgIG1vZGFsLnVwZGF0ZUNvbnRlbnQocmVzcG9uc2UuY29udGVudCk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLmJpbmRHaWZ0V3JhcHBpbmdGb3JtKCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYmluZEdpZnRXcmFwcGluZ0Zvcm0oKSB7XG4gICAgICAgICQoJy5naWZ0V3JhcHBpbmctc2VsZWN0Jykub24oJ2NoYW5nZScsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRzZWxlY3QgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICAgICAgY29uc3QgaWQgPSAkc2VsZWN0LnZhbCgpO1xuICAgICAgICAgICAgY29uc3QgaW5kZXggPSAkc2VsZWN0LmRhdGEoJ2luZGV4Jyk7XG5cbiAgICAgICAgICAgIGlmICghaWQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IGFsbG93TWVzc2FnZSA9ICRzZWxlY3QuZmluZChgb3B0aW9uW3ZhbHVlPSR7aWR9XWApLmRhdGEoJ2FsbG93TWVzc2FnZScpO1xuXG4gICAgICAgICAgICAkKGAuZ2lmdFdyYXBwaW5nLWltYWdlLSR7aW5kZXh9YCkuaGlkZSgpO1xuICAgICAgICAgICAgJChgI2dpZnRXcmFwcGluZy1pbWFnZS0ke2luZGV4fS0ke2lkfWApLnNob3coKTtcblxuICAgICAgICAgICAgaWYgKGFsbG93TWVzc2FnZSkge1xuICAgICAgICAgICAgICAgICQoYCNnaWZ0V3JhcHBpbmctbWVzc2FnZS0ke2luZGV4fWApLnNob3coKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChgI2dpZnRXcmFwcGluZy1tZXNzYWdlLSR7aW5kZXh9YCkuaGlkZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAkKCcuZ2lmdFdyYXBwaW5nLXNlbGVjdCcpLnRyaWdnZXIoJ2NoYW5nZScpO1xuXG4gICAgICAgIGZ1bmN0aW9uIHRvZ2dsZVZpZXdzKCkge1xuICAgICAgICAgICAgY29uc3QgdmFsdWUgPSAkKCdpbnB1dDpyYWRpb1tuYW1lID1cImdpZnR3cmFwdHlwZVwiXTpjaGVja2VkJykudmFsKCk7XG4gICAgICAgICAgICBjb25zdCAkc2luZ2xlRm9ybSA9ICQoJy5naWZ0V3JhcHBpbmctc2luZ2xlJyk7XG4gICAgICAgICAgICBjb25zdCAkbXVsdGlGb3JtID0gJCgnLmdpZnRXcmFwcGluZy1tdWx0aXBsZScpO1xuXG4gICAgICAgICAgICBpZiAodmFsdWUgPT09ICdzYW1lJykge1xuICAgICAgICAgICAgICAgICRzaW5nbGVGb3JtLnNob3coKTtcbiAgICAgICAgICAgICAgICAkbXVsdGlGb3JtLmhpZGUoKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJHNpbmdsZUZvcm0uaGlkZSgpO1xuICAgICAgICAgICAgICAgICRtdWx0aUZvcm0uc2hvdygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgJCgnW25hbWU9XCJnaWZ0d3JhcHR5cGVcIl0nKS5vbignY2xpY2snLCB0b2dnbGVWaWV3cyk7XG5cbiAgICAgICAgdG9nZ2xlVmlld3MoKTtcbiAgICB9XG5cbiAgICBiaW5kRXZlbnRzKCkge1xuICAgICAgICB0aGlzLmJpbmRDYXJ0RXZlbnRzKCk7XG4gICAgICAgIHRoaXMuYmluZFByb21vQ29kZUV2ZW50cygpO1xuICAgICAgICB0aGlzLmJpbmRHaWZ0V3JhcHBpbmdFdmVudHMoKTtcbiAgICAgICAgdGhpcy5iaW5kR2lmdENlcnRpZmljYXRlRXZlbnRzKCk7XG5cbiAgICAgICAgLy8gaW5pdGlhdGUgc2hpcHBpbmcgZXN0aW1hdG9yIG1vZHVsZVxuICAgICAgICBjb25zdCBzaGlwcGluZ0Vycm9yTWVzc2FnZXMgPSB7XG4gICAgICAgICAgICBjb3VudHJ5OiB0aGlzLmNvbnRleHQuc2hpcHBpbmdDb3VudHJ5RXJyb3JNZXNzYWdlLFxuICAgICAgICAgICAgcHJvdmluY2U6IHRoaXMuY29udGV4dC5zaGlwcGluZ1Byb3ZpbmNlRXJyb3JNZXNzYWdlLFxuICAgICAgICB9O1xuICAgICAgICB0aGlzLnNoaXBwaW5nRXN0aW1hdG9yID0gbmV3IFNoaXBwaW5nRXN0aW1hdG9yKCQoJ1tkYXRhLXNoaXBwaW5nLWVzdGltYXRvcl0nKSwgc2hpcHBpbmdFcnJvck1lc3NhZ2VzKTtcbiAgICB9XG59XG4iLCJpbXBvcnQgc3RhdGVDb3VudHJ5IGZyb20gJy4uL2NvbW1vbi9zdGF0ZS1jb3VudHJ5JztcbmltcG9ydCBub2QgZnJvbSAnLi4vY29tbW9uL25vZCc7XG5pbXBvcnQgdXRpbHMgZnJvbSAnQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHMnO1xuaW1wb3J0IHsgVmFsaWRhdG9ycywgYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSB9IGZyb20gJy4uL2NvbW1vbi91dGlscy9mb3JtLXV0aWxzJztcbmltcG9ydCBjb2xsYXBzaWJsZUZhY3RvcnkgZnJvbSAnLi4vY29tbW9uL2NvbGxhcHNpYmxlJztcbmltcG9ydCBzd2FsIGZyb20gJy4uL2dsb2JhbC9zd2VldC1hbGVydCc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNoaXBwaW5nRXN0aW1hdG9yIHtcbiAgICBjb25zdHJ1Y3RvcigkZWxlbWVudCwgc2hpcHBpbmdFcnJvck1lc3NhZ2VzKSB7XG4gICAgICAgIHRoaXMuJGVsZW1lbnQgPSAkZWxlbWVudDtcblxuICAgICAgICB0aGlzLiRzdGF0ZSA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScsIHRoaXMuJGVsZW1lbnQpO1xuICAgICAgICB0aGlzLmlzRXN0aW1hdG9yRm9ybU9wZW5lZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNoaXBwaW5nRXJyb3JNZXNzYWdlcyA9IHNoaXBwaW5nRXJyb3JNZXNzYWdlcztcbiAgICAgICAgdGhpcy5pbml0Rm9ybVZhbGlkYXRpb24oKTtcbiAgICAgICAgdGhpcy5iaW5kU3RhdGVDb3VudHJ5Q2hhbmdlKCk7XG4gICAgICAgIHRoaXMuYmluZEVzdGltYXRvckV2ZW50cygpO1xuICAgIH1cblxuICAgIGluaXRGb3JtVmFsaWRhdGlvbigpIHtcbiAgICAgICAgY29uc3Qgc2hpcHBpbmdFc3RpbWF0b3JBbGVydCA9ICQoJy5zaGlwcGluZy1xdW90ZXMnKTtcblxuICAgICAgICB0aGlzLnNoaXBwaW5nRXN0aW1hdG9yID0gJ2Zvcm1bZGF0YS1zaGlwcGluZy1lc3RpbWF0b3JdJztcbiAgICAgICAgdGhpcy5zaGlwcGluZ1ZhbGlkYXRvciA9IG5vZCh7XG4gICAgICAgICAgICBzdWJtaXQ6IGAke3RoaXMuc2hpcHBpbmdFc3RpbWF0b3J9IC5zaGlwcGluZy1lc3RpbWF0ZS1zdWJtaXRgLFxuICAgICAgICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxuICAgICAgICB9KTtcblxuICAgICAgICAkKCcuc2hpcHBpbmctZXN0aW1hdGUtc3VibWl0JywgdGhpcy4kZWxlbWVudCkub24oJ2NsaWNrJywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgLy8gZXN0aW1hdG9yIGVycm9yIG1lc3NhZ2VzIGFyZSBiZWluZyBpbmplY3RlZCBpbiBodG1sIGFzIGEgcmVzdWx0XG4gICAgICAgICAgICAvLyBvZiB1c2VyIHN1Ym1pdDsgY2xlYXJpbmcgYW5kIGFkZGluZyByb2xlIG9uIHN1Ym1pdCBwcm92aWRlc1xuICAgICAgICAgICAgLy8gcmVndWxhciBhbm5vdW5jZW1lbnQgb2YgdGhlc2UgZXJyb3IgbWVzc2FnZXNcbiAgICAgICAgICAgIGlmIChzaGlwcGluZ0VzdGltYXRvckFsZXJ0LmF0dHIoJ3JvbGUnKSkge1xuICAgICAgICAgICAgICAgIHNoaXBwaW5nRXN0aW1hdG9yQWxlcnQucmVtb3ZlQXR0cigncm9sZScpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBzaGlwcGluZ0VzdGltYXRvckFsZXJ0LmF0dHIoJ3JvbGUnLCAnYWxlcnQnKTtcbiAgICAgICAgICAgIC8vIFdoZW4gc3dpdGNoaW5nIGJldHdlZW4gY291bnRyaWVzLCB0aGUgc3RhdGUvcmVnaW9uIGlzIGR5bmFtaWNcbiAgICAgICAgICAgIC8vIE9ubHkgcGVyZm9ybSBhIGNoZWNrIGZvciBhbGwgZmllbGRzIHdoZW4gY291bnRyeSBoYXMgYSB2YWx1ZVxuICAgICAgICAgICAgLy8gT3RoZXJ3aXNlIGFyZUFsbCgndmFsaWQnKSB3aWxsIGNoZWNrIGNvdW50cnkgZm9yIHZhbGlkaXR5XG4gICAgICAgICAgICBpZiAoJChgJHt0aGlzLnNoaXBwaW5nRXN0aW1hdG9yfSBzZWxlY3RbbmFtZT1cInNoaXBwaW5nLWNvdW50cnlcIl1gKS52YWwoKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuc2hpcHBpbmdWYWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0aGlzLnNoaXBwaW5nVmFsaWRhdG9yLmFyZUFsbCgndmFsaWQnKSkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy5iaW5kVmFsaWRhdGlvbigpO1xuICAgICAgICB0aGlzLmJpbmRTdGF0ZVZhbGlkYXRpb24oKTtcbiAgICAgICAgdGhpcy5iaW5kVVBTUmF0ZXMoKTtcbiAgICB9XG5cbiAgICBiaW5kVmFsaWRhdGlvbigpIHtcbiAgICAgICAgdGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5hZGQoW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHNlbGVjdG9yOiBgJHt0aGlzLnNoaXBwaW5nRXN0aW1hdG9yfSBzZWxlY3RbbmFtZT1cInNoaXBwaW5nLWNvdW50cnlcIl1gLFxuICAgICAgICAgICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBjb3VudHJ5SWQgPSBOdW1iZXIodmFsKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcmVzdWx0ID0gY291bnRyeUlkICE9PSAwICYmICFOdW1iZXIuaXNOYU4oY291bnRyeUlkKTtcblxuICAgICAgICAgICAgICAgICAgICBjYihyZXN1bHQpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLnNoaXBwaW5nRXJyb3JNZXNzYWdlcy5jb3VudHJ5LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgXSk7XG4gICAgfVxuXG4gICAgYmluZFN0YXRlVmFsaWRhdGlvbigpIHtcbiAgICAgICAgdGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5hZGQoW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHNlbGVjdG9yOiAkKGAke3RoaXMuc2hpcHBpbmdFc3RpbWF0b3J9IHNlbGVjdFtuYW1lPVwic2hpcHBpbmctc3RhdGVcIl1gKSxcbiAgICAgICAgICAgICAgICB2YWxpZGF0ZTogKGNiKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGxldCByZXN1bHQ7XG5cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgJGVsZSA9ICQoYCR7dGhpcy5zaGlwcGluZ0VzdGltYXRvcn0gc2VsZWN0W25hbWU9XCJzaGlwcGluZy1zdGF0ZVwiXWApO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmICgkZWxlLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZWxlVmFsID0gJGVsZS52YWwoKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0ID0gZWxlVmFsICYmIGVsZVZhbC5sZW5ndGggJiYgZWxlVmFsICE9PSAnU3RhdGUvcHJvdmluY2UnO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5zaGlwcGluZ0Vycm9yTWVzc2FnZXMucHJvdmluY2UsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBUb2dnbGUgYmV0d2VlbiBkZWZhdWx0IHNoaXBwaW5nIGFuZCB1cHMgc2hpcHBpbmcgcmF0ZXNcbiAgICAgKi9cbiAgICBiaW5kVVBTUmF0ZXMoKSB7XG4gICAgICAgIGNvbnN0IFVQU1JhdGVUb2dnbGUgPSAnLmVzdGltYXRvci1mb3JtLXRvZ2dsZVVQU1JhdGUnO1xuXG4gICAgICAgICQoJ2JvZHknKS5vbignY2xpY2snLCBVUFNSYXRlVG9nZ2xlLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRlc3RpbWF0b3JGb3JtVXBzID0gJCgnLmVzdGltYXRvci1mb3JtLS11cHMnKTtcbiAgICAgICAgICAgIGNvbnN0ICRlc3RpbWF0b3JGb3JtRGVmYXVsdCA9ICQoJy5lc3RpbWF0b3ItZm9ybS0tZGVmYXVsdCcpO1xuXG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICAgICAkZXN0aW1hdG9yRm9ybVVwcy50b2dnbGVDbGFzcygndS1oaWRkZW5WaXN1YWxseScpO1xuICAgICAgICAgICAgJGVzdGltYXRvckZvcm1EZWZhdWx0LnRvZ2dsZUNsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGJpbmRTdGF0ZUNvdW50cnlDaGFuZ2UoKSB7XG4gICAgICAgIGxldCAkbGFzdDtcblxuICAgICAgICAvLyBSZXF1ZXN0cyB0aGUgc3RhdGVzIGZvciBhIGNvdW50cnkgd2l0aCBBSkFYXG4gICAgICAgIHN0YXRlQ291bnRyeSh0aGlzLiRzdGF0ZSwgdGhpcy5jb250ZXh0LCB7IHVzZUlkRm9yU3RhdGVzOiB0cnVlIH0sIChlcnIsIGZpZWxkKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dDogZXJyLFxuICAgICAgICAgICAgICAgICAgICBpY29uOiAnZXJyb3InLFxuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0ICRmaWVsZCA9ICQoZmllbGQpO1xuXG4gICAgICAgICAgICBpZiAodGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5nZXRTdGF0dXModGhpcy4kc3RhdGUpICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIHRoaXMuc2hpcHBpbmdWYWxpZGF0b3IucmVtb3ZlKHRoaXMuJHN0YXRlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKCRsYXN0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5yZW1vdmUoJGxhc3QpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoJGZpZWxkLmlzKCdzZWxlY3QnKSkge1xuICAgICAgICAgICAgICAgICRsYXN0ID0gZmllbGQ7XG4gICAgICAgICAgICAgICAgdGhpcy5iaW5kU3RhdGVWYWxpZGF0aW9uKCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICRmaWVsZC5hdHRyKCdwbGFjZWhvbGRlcicsICdTdGF0ZS9wcm92aW5jZScpO1xuICAgICAgICAgICAgICAgIFZhbGlkYXRvcnMuY2xlYW5VcFN0YXRlVmFsaWRhdGlvbihmaWVsZCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFdoZW4geW91IGNoYW5nZSBhIGNvdW50cnksIHlvdSBzd2FwIHRoZSBzdGF0ZS9wcm92aW5jZSBiZXR3ZWVuIGFuIGlucHV0IGFuZCBhIHNlbGVjdCBkcm9wZG93blxuICAgICAgICAgICAgLy8gTm90IGFsbCBjb3VudHJpZXMgcmVxdWlyZSB0aGUgcHJvdmluY2UgdG8gYmUgZmlsbGVkXG4gICAgICAgICAgICAvLyBXZSBoYXZlIHRvIHJlbW92ZSB0aGlzIGNsYXNzIHdoZW4gd2Ugc3dhcCBzaW5jZSBub2QgdmFsaWRhdGlvbiBkb2Vzbid0IGNsZWFudXAgZm9yIHVzXG4gICAgICAgICAgICAkKHRoaXMuc2hpcHBpbmdFc3RpbWF0b3IpLmZpbmQoJy5mb3JtLWZpZWxkLS1zdWNjZXNzJykucmVtb3ZlQ2xhc3MoJ2Zvcm0tZmllbGQtLXN1Y2Nlc3MnKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdG9nZ2xlRXN0aW1hdG9yRm9ybVN0YXRlKHRvZ2dsZUJ1dHRvbiwgYnV0dG9uU2VsZWN0b3IsICR0b2dnbGVDb250YWluZXIpIHtcbiAgICAgICAgY29uc3QgY2hhbmdlQXR0cmlidXRlc09uVG9nZ2xlID0gKHNlbGVjdG9yVG9BY3RpdmF0ZSkgPT4ge1xuICAgICAgICAgICAgJCh0b2dnbGVCdXR0b24pLmF0dHIoJ2FyaWEtbGFiZWxsZWRieScsIHNlbGVjdG9yVG9BY3RpdmF0ZSk7XG4gICAgICAgICAgICAkKGJ1dHRvblNlbGVjdG9yKS50ZXh0KCQoYCMke3NlbGVjdG9yVG9BY3RpdmF0ZX1gKS50ZXh0KCkpO1xuICAgICAgICB9O1xuXG4gICAgICAgIGlmICghdGhpcy5pc0VzdGltYXRvckZvcm1PcGVuZWQpIHtcbiAgICAgICAgICAgIGNoYW5nZUF0dHJpYnV0ZXNPblRvZ2dsZSgnZXN0aW1hdG9yLWNsb3NlJyk7XG4gICAgICAgICAgICAkdG9nZ2xlQ29udGFpbmVyLnJlbW92ZUNsYXNzKCd1LWhpZGRlbicpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY2hhbmdlQXR0cmlidXRlc09uVG9nZ2xlKCdlc3RpbWF0b3ItYWRkJyk7XG4gICAgICAgICAgICAkdG9nZ2xlQ29udGFpbmVyLmFkZENsYXNzKCd1LWhpZGRlbicpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuaXNFc3RpbWF0b3JGb3JtT3BlbmVkID0gIXRoaXMuaXNFc3RpbWF0b3JGb3JtT3BlbmVkO1xuICAgIH1cblxuICAgIGJpbmRFc3RpbWF0b3JFdmVudHMoKSB7XG4gICAgICAgIGNvbnN0ICRlc3RpbWF0b3JDb250YWluZXIgPSAkKCcuc2hpcHBpbmctZXN0aW1hdG9yJyk7XG4gICAgICAgIGNvbnN0ICRlc3RpbWF0b3JGb3JtID0gJCgnLmVzdGltYXRvci1mb3JtJyk7XG4gICAgICAgIGNvbGxhcHNpYmxlRmFjdG9yeSgpO1xuICAgICAgICAkZXN0aW1hdG9yRm9ybS5vbignc3VibWl0JywgZXZlbnQgPT4ge1xuICAgICAgICAgICAgY29uc3QgcGFyYW1zID0ge1xuICAgICAgICAgICAgICAgIGNvdW50cnlfaWQ6ICQoJ1tuYW1lPVwic2hpcHBpbmctY291bnRyeVwiXScsICRlc3RpbWF0b3JGb3JtKS52YWwoKSxcbiAgICAgICAgICAgICAgICBzdGF0ZV9pZDogJCgnW25hbWU9XCJzaGlwcGluZy1zdGF0ZVwiXScsICRlc3RpbWF0b3JGb3JtKS52YWwoKSxcbiAgICAgICAgICAgICAgICBjaXR5OiAkKCdbbmFtZT1cInNoaXBwaW5nLWNpdHlcIl0nLCAkZXN0aW1hdG9yRm9ybSkudmFsKCksXG4gICAgICAgICAgICAgICAgemlwX2NvZGU6ICQoJ1tuYW1lPVwic2hpcHBpbmctemlwXCJdJywgJGVzdGltYXRvckZvcm0pLnZhbCgpLFxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgICAgdXRpbHMuYXBpLmNhcnQuZ2V0U2hpcHBpbmdRdW90ZXMocGFyYW1zLCAnY2FydC9zaGlwcGluZy1xdW90ZXMnLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgICAgICQoJy5zaGlwcGluZy1xdW90ZXMnKS5odG1sKHJlc3BvbnNlLmNvbnRlbnQpO1xuXG4gICAgICAgICAgICAgICAgLy8gYmluZCB0aGUgc2VsZWN0IGJ1dHRvblxuICAgICAgICAgICAgICAgICQoJy5zZWxlY3Qtc2hpcHBpbmctcXVvdGUnKS5vbignY2xpY2snLCBjbGlja0V2ZW50ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcXVvdGVJZCA9ICQoJy5zaGlwcGluZy1xdW90ZTpjaGVja2VkJykudmFsKCk7XG5cbiAgICAgICAgICAgICAgICAgICAgY2xpY2tFdmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICAgICAgICAgICAgIHV0aWxzLmFwaS5jYXJ0LnN1Ym1pdFNoaXBwaW5nUXVvdGUocXVvdGVJZCwgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcblxuICAgICAgICAkKCcuc2hpcHBpbmctZXN0aW1hdGUtc2hvdycpLm9uKCdjbGljaycsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLnRvZ2dsZUVzdGltYXRvckZvcm1TdGF0ZShldmVudC5jdXJyZW50VGFyZ2V0LCAnLnNoaXBwaW5nLWVzdGltYXRlLXNob3dfX2J0bi1uYW1lJywgJGVzdGltYXRvckNvbnRhaW5lcik7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cbiIsImltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgUHJvZHVjdERldGFpbHNCYXNlLCB7IG9wdGlvbkNoYW5nZURlY29yYXRvciB9IGZyb20gJy4vcHJvZHVjdC1kZXRhaWxzLWJhc2UnO1xuaW1wb3J0IHsgaXNFbXB0eSB9IGZyb20gJ2xvZGFzaCc7XG5pbXBvcnQgeyBpc0Jyb3dzZXJJRSwgY29udmVydEludG9BcnJheSB9IGZyb20gJy4vdXRpbHMvaWUtaGVscGVycyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENhcnRJdGVtRGV0YWlscyBleHRlbmRzIFByb2R1Y3REZXRhaWxzQmFzZSB7XG4gICAgY29uc3RydWN0b3IoJHNjb3BlLCBjb250ZXh0LCBwcm9kdWN0QXR0cmlidXRlc0RhdGEgPSB7fSkge1xuICAgICAgICBzdXBlcigkc2NvcGUsIGNvbnRleHQpO1xuXG4gICAgICAgIGNvbnN0ICRmb3JtID0gJCgnI0NhcnRFZGl0UHJvZHVjdEZpZWxkc0Zvcm0nLCB0aGlzLiRzY29wZSk7XG4gICAgICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQgPSAkKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZXMtd3JhcHBlcl0nLCAkZm9ybSk7XG4gICAgICAgIGNvbnN0IGhhc09wdGlvbnMgPSAkcHJvZHVjdE9wdGlvbnNFbGVtZW50Lmh0bWwoKS50cmltKCkubGVuZ3RoO1xuICAgICAgICBjb25zdCBoYXNEZWZhdWx0T3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQuZmluZCgnW2RhdGEtZGVmYXVsdF0nKS5sZW5ndGg7XG5cbiAgICAgICAgJHByb2R1Y3RPcHRpb25zRWxlbWVudC5vbignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zZXRQcm9kdWN0VmFyaWFudCgpO1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBvcHRpb25DaGFuZ2VDYWxsYmFjayA9IG9wdGlvbkNoYW5nZURlY29yYXRvci5jYWxsKHRoaXMsIGhhc0RlZmF1bHRPcHRpb25zKTtcblxuICAgICAgICAvLyBVcGRhdGUgcHJvZHVjdCBhdHRyaWJ1dGVzLiBBbHNvIHVwZGF0ZSB0aGUgaW5pdGlhbCB2aWV3IGluIGNhc2UgaXRlbXMgYXJlIG9vc1xuICAgICAgICAvLyBvciBoYXZlIGRlZmF1bHQgdmFyaWFudCBwcm9wZXJ0aWVzIHRoYXQgY2hhbmdlIHRoZSB2aWV3XG4gICAgICAgIGlmICgoaXNFbXB0eShwcm9kdWN0QXR0cmlidXRlc0RhdGEpIHx8IGhhc0RlZmF1bHRPcHRpb25zKSAmJiBoYXNPcHRpb25zKSB7XG4gICAgICAgICAgICBjb25zdCBwcm9kdWN0SWQgPSB0aGlzLmNvbnRleHQucHJvZHVjdEZvckNoYW5nZUlkO1xuXG4gICAgICAgICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksICdwcm9kdWN0cy9idWxrLWRpc2NvdW50LXJhdGVzJywgb3B0aW9uQ2hhbmdlQ2FsbGJhY2spO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc2V0UHJvZHVjdFZhcmlhbnQoKSB7XG4gICAgICAgIGNvbnN0IHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMgPSBbXTtcbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IFtdO1xuXG4gICAgICAgICQuZWFjaCgkKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZV0nKSwgKGluZGV4LCB2YWx1ZSkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uTGFiZWwgPSB2YWx1ZS5jaGlsZHJlblswXS5pbm5lclRleHQ7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25UaXRsZSA9IG9wdGlvbkxhYmVsLnNwbGl0KCc6JylbMF0udHJpbSgpO1xuICAgICAgICAgICAgY29uc3QgcmVxdWlyZWQgPSBvcHRpb25MYWJlbC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdyZXF1aXJlZCcpO1xuICAgICAgICAgICAgY29uc3QgdHlwZSA9IHZhbHVlLmdldEF0dHJpYnV0ZSgnZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZScpO1xuXG4gICAgICAgICAgICBpZiAoKHR5cGUgPT09ICdpbnB1dC1maWxlJyB8fCB0eXBlID09PSAnaW5wdXQtdGV4dCcgfHwgdHlwZSA9PT0gJ2lucHV0LW51bWJlcicpICYmIHZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ2lucHV0JykudmFsdWUgPT09ICcnICYmIHJlcXVpcmVkKSB7XG4gICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHR5cGUgPT09ICd0ZXh0YXJlYScgJiYgdmFsdWUucXVlcnlTZWxlY3RvcigndGV4dGFyZWEnKS52YWx1ZSA9PT0gJycgJiYgcmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZSA9PT0gJ2RhdGUnKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgaXNTYXRpc2ZpZWQgPSBBcnJheS5mcm9tKHZhbHVlLnF1ZXJ5U2VsZWN0b3JBbGwoJ3NlbGVjdCcpKS5ldmVyeSgoc2VsZWN0KSA9PiBzZWxlY3Quc2VsZWN0ZWRJbmRleCAhPT0gMCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoaXNTYXRpc2ZpZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgZGF0ZVN0cmluZyA9IEFycmF5LmZyb20odmFsdWUucXVlcnlTZWxlY3RvckFsbCgnc2VsZWN0JykpLm1hcCgoeCkgPT4geC52YWx1ZSkuam9pbignLScpO1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7ZGF0ZVN0cmluZ31gKTtcblxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHJlcXVpcmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3NldC1zZWxlY3QnKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc2VsZWN0ID0gdmFsdWUucXVlcnlTZWxlY3Rvcignc2VsZWN0Jyk7XG4gICAgICAgICAgICAgICAgY29uc3Qgc2VsZWN0ZWRJbmRleCA9IHNlbGVjdC5zZWxlY3RlZEluZGV4O1xuXG4gICAgICAgICAgICAgICAgaWYgKHNlbGVjdGVkSW5kZXggIT09IDApIHtcbiAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke3NlbGVjdC5vcHRpb25zW3NlbGVjdGVkSW5kZXhdLmlubmVyVGV4dH1gKTtcblxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHJlcXVpcmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3NldC1yZWN0YW5nbGUnIHx8IHR5cGUgPT09ICdzZXQtcmFkaW8nIHx8IHR5cGUgPT09ICdzd2F0Y2gnIHx8IHR5cGUgPT09ICdpbnB1dC1jaGVja2JveCcgfHwgdHlwZSA9PT0gJ3Byb2R1Y3QtbGlzdCcpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBjaGVja2VkID0gdmFsdWUucXVlcnlTZWxlY3RvcignOmNoZWNrZWQnKTtcbiAgICAgICAgICAgICAgICBpZiAoY2hlY2tlZCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBnZXRTZWxlY3RlZE9wdGlvbkxhYmVsID0gKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJvZHVjdFZhcmlhbnRzbGlzdCA9IGNvbnZlcnRJbnRvQXJyYXkodmFsdWUuY2hpbGRyZW4pO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbWF0Y2hMYWJlbEZvckNoZWNrZWRJbnB1dCA9IGlucHQgPT4gaW5wdC5kYXRhc2V0LnByb2R1Y3RBdHRyaWJ1dGVWYWx1ZSA9PT0gY2hlY2tlZC52YWx1ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBwcm9kdWN0VmFyaWFudHNsaXN0LmZpbHRlcihtYXRjaExhYmVsRm9yQ2hlY2tlZElucHV0KVswXTtcbiAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdzZXQtcmVjdGFuZ2xlJyB8fCB0eXBlID09PSAnc2V0LXJhZGlvJyB8fCB0eXBlID09PSAncHJvZHVjdC1saXN0Jykge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBpc0Jyb3dzZXJJRSA/IGdldFNlbGVjdGVkT3B0aW9uTGFiZWwoKS5pbm5lclRleHQudHJpbSgpIDogY2hlY2tlZC5sYWJlbHNbMF0uaW5uZXJUZXh0O1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGxhYmVsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke2xhYmVsfWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdzd2F0Y2gnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsYWJlbCA9IGlzQnJvd3NlcklFID8gZ2V0U2VsZWN0ZWRPcHRpb25MYWJlbCgpLmNoaWxkcmVuWzBdIDogY2hlY2tlZC5sYWJlbHNbMF0uY2hpbGRyZW5bMF07XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAobGFiZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7bGFiZWwudGl0bGV9YCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ2lucHV0LWNoZWNrYm94Jykge1xuICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfTpZZXNgKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ2lucHV0LWNoZWNrYm94Jykge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9Ok5vYCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHJlcXVpcmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBsZXQgcHJvZHVjdFZhcmlhbnQgPSB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLmxlbmd0aCA9PT0gMCA/IG9wdGlvbnMuc29ydCgpLmpvaW4oJywgJykgOiAndW5zYXRpc2ZpZWQnO1xuICAgICAgICBjb25zdCB2aWV3ID0gJCgnLm1vZGFsLWhlYWRlci10aXRsZScpO1xuXG4gICAgICAgIGlmIChwcm9kdWN0VmFyaWFudCkge1xuICAgICAgICAgICAgcHJvZHVjdFZhcmlhbnQgPSBwcm9kdWN0VmFyaWFudCA9PT0gJ3Vuc2F0aXNmaWVkJyA/ICcnIDogcHJvZHVjdFZhcmlhbnQ7XG4gICAgICAgICAgICBpZiAodmlldy5hdHRyKCdkYXRhLWV2ZW50LXR5cGUnKSkge1xuICAgICAgICAgICAgICAgIHZpZXcuYXR0cignZGF0YS1wcm9kdWN0LXZhcmlhbnQnLCBwcm9kdWN0VmFyaWFudCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3ROYW1lID0gdmlldy5odG1sKCkubWF0Y2goLycoLio/KScvKVsxXTtcbiAgICAgICAgICAgICAgICBjb25zdCBjYXJkID0gJChgW2RhdGEtbmFtZT1cIiR7cHJvZHVjdE5hbWV9XCJdYCk7XG4gICAgICAgICAgICAgICAgY2FyZC5hdHRyKCdkYXRhLXByb2R1Y3QtdmFyaWFudCcsIHByb2R1Y3RWYXJpYW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEhpZGUgb3IgbWFyayBhcyB1bmF2YWlsYWJsZSBvdXQgb2Ygc3RvY2sgYXR0cmlidXRlcyBpZiBlbmFibGVkXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcbiAgICAgKi9cbiAgICB1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKSB7XG4gICAgICAgIHN1cGVyLnVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzKGRhdGEpO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLmZpbmQoJy5tb2RhbC1jb250ZW50JykucmVtb3ZlQ2xhc3MoJ2hpZGUtY29udGVudCcpO1xuICAgIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIChjZXJ0KSB7XG4gICAgaWYgKHR5cGVvZiBjZXJ0ICE9PSAnc3RyaW5nJyB8fCBjZXJ0Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gQWRkIGFueSBjdXN0b20gZ2lmdCBjZXJ0aWZpY2F0ZSB2YWxpZGF0aW9uIGxvZ2ljIGhlcmVcbiAgICByZXR1cm4gdHJ1ZTtcbn1cbiIsImltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgXyBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IHsgaW5zZXJ0U3RhdGVIaWRkZW5GaWVsZCB9IGZyb20gJy4vdXRpbHMvZm9ybS11dGlscyc7XG5pbXBvcnQgeyBzaG93QWxlcnRNb2RhbCB9IGZyb20gJy4uL2dsb2JhbC9tb2RhbCc7XG5cbi8qKlxuICogSWYgdGhlcmUgYXJlIG5vIG9wdGlvbnMgZnJvbSBiY2FwcCwgYSB0ZXh0IGZpZWxkIHdpbGwgYmUgc2VudC4gVGhpcyB3aWxsIGNyZWF0ZSBhIHNlbGVjdCBlbGVtZW50IHRvIGhvbGQgb3B0aW9ucyBhZnRlciB0aGUgcmVtb3RlIHJlcXVlc3QuXG4gKiBAcmV0dXJucyB7alF1ZXJ5fEhUTUxFbGVtZW50fVxuICovXG5mdW5jdGlvbiBtYWtlU3RhdGVSZXF1aXJlZChzdGF0ZUVsZW1lbnQsIGNvbnRleHQpIHtcbiAgICBjb25zdCBhdHRycyA9IF8udHJhbnNmb3JtKHN0YXRlRWxlbWVudC5wcm9wKCdhdHRyaWJ1dGVzJyksIChyZXN1bHQsIGl0ZW0pID0+IHtcbiAgICAgICAgY29uc3QgcmV0ID0gcmVzdWx0O1xuICAgICAgICByZXRbaXRlbS5uYW1lXSA9IGl0ZW0udmFsdWU7XG4gICAgICAgIHJldHVybiByZXQ7XG4gICAgfSk7XG5cbiAgICBjb25zdCByZXBsYWNlbWVudEF0dHJpYnV0ZXMgPSB7XG4gICAgICAgIGlkOiBhdHRycy5pZCxcbiAgICAgICAgJ2RhdGEtbGFiZWwnOiBhdHRyc1snZGF0YS1sYWJlbCddLFxuICAgICAgICBjbGFzczogJ2Zvcm0tc2VsZWN0JyxcbiAgICAgICAgbmFtZTogYXR0cnMubmFtZSxcbiAgICAgICAgJ2RhdGEtZmllbGQtdHlwZSc6IGF0dHJzWydkYXRhLWZpZWxkLXR5cGUnXSxcbiAgICB9O1xuXG4gICAgc3RhdGVFbGVtZW50LnJlcGxhY2VXaXRoKCQoJzxzZWxlY3Q+PC9zZWxlY3Q+JywgcmVwbGFjZW1lbnRBdHRyaWJ1dGVzKSk7XG5cbiAgICBjb25zdCAkbmV3RWxlbWVudCA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScpO1xuICAgIGNvbnN0ICRoaWRkZW5JbnB1dCA9ICQoJ1tuYW1lKj1cIkZvcm1GaWVsZElzVGV4dFwiXScpO1xuXG4gICAgaWYgKCRoaWRkZW5JbnB1dC5sZW5ndGggIT09IDApIHtcbiAgICAgICAgJGhpZGRlbklucHV0LnJlbW92ZSgpO1xuICAgIH1cblxuICAgIGlmICgkbmV3RWxlbWVudC5wcmV2KCkuZmluZCgnc21hbGwnKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gU3RyaW5nIGlzIGluamVjdGVkIGZyb20gbG9jYWxpemVyXG4gICAgICAgICRuZXdFbGVtZW50LnByZXYoKS5hcHBlbmQoYDxzbWFsbD4ke2NvbnRleHQucmVxdWlyZWR9PC9zbWFsbD5gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgICAkbmV3RWxlbWVudC5wcmV2KCkuZmluZCgnc21hbGwnKS5zaG93KCk7XG4gICAgfVxuXG4gICAgcmV0dXJuICRuZXdFbGVtZW50O1xufVxuXG4vKipcbiAqIElmIGEgY291bnRyeSB3aXRoIHN0YXRlcyBpcyB0aGUgZGVmYXVsdCwgYSBzZWxlY3Qgd2lsbCBiZSBzZW50LFxuICogSW4gdGhpcyBjYXNlIHdlIG5lZWQgdG8gYmUgYWJsZSB0byBzd2l0Y2ggdG8gYW4gaW5wdXQgZmllbGQgYW5kIGhpZGUgdGhlIHJlcXVpcmVkIGZpZWxkXG4gKi9cbmZ1bmN0aW9uIG1ha2VTdGF0ZU9wdGlvbmFsKHN0YXRlRWxlbWVudCkge1xuICAgIGNvbnN0IGF0dHJzID0gXy50cmFuc2Zvcm0oc3RhdGVFbGVtZW50LnByb3AoJ2F0dHJpYnV0ZXMnKSwgKHJlc3VsdCwgaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCByZXQgPSByZXN1bHQ7XG4gICAgICAgIHJldFtpdGVtLm5hbWVdID0gaXRlbS52YWx1ZTtcblxuICAgICAgICByZXR1cm4gcmV0O1xuICAgIH0pO1xuXG4gICAgY29uc3QgcmVwbGFjZW1lbnRBdHRyaWJ1dGVzID0ge1xuICAgICAgICB0eXBlOiAndGV4dCcsXG4gICAgICAgIGlkOiBhdHRycy5pZCxcbiAgICAgICAgJ2RhdGEtbGFiZWwnOiBhdHRyc1snZGF0YS1sYWJlbCddLFxuICAgICAgICBjbGFzczogJ2Zvcm0taW5wdXQnLFxuICAgICAgICBuYW1lOiBhdHRycy5uYW1lLFxuICAgICAgICAnZGF0YS1maWVsZC10eXBlJzogYXR0cnNbJ2RhdGEtZmllbGQtdHlwZSddLFxuICAgIH07XG5cbiAgICBzdGF0ZUVsZW1lbnQucmVwbGFjZVdpdGgoJCgnPGlucHV0IC8+JywgcmVwbGFjZW1lbnRBdHRyaWJ1dGVzKSk7XG5cbiAgICBjb25zdCAkbmV3RWxlbWVudCA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScpO1xuXG4gICAgaWYgKCRuZXdFbGVtZW50Lmxlbmd0aCAhPT0gMCkge1xuICAgICAgICBpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkKCRuZXdFbGVtZW50KTtcbiAgICAgICAgJG5ld0VsZW1lbnQucHJldigpLmZpbmQoJ3NtYWxsJykuaGlkZSgpO1xuICAgIH1cblxuICAgIHJldHVybiAkbmV3RWxlbWVudDtcbn1cblxuLyoqXG4gKiBBZGRzIHRoZSBhcnJheSBvZiBvcHRpb25zIGZyb20gdGhlIHJlbW90ZSByZXF1ZXN0IHRvIHRoZSBuZXdseSBjcmVhdGVkIHNlbGVjdCBib3guXG4gKiBAcGFyYW0ge09iamVjdH0gc3RhdGVzQXJyYXlcbiAqIEBwYXJhbSB7alF1ZXJ5fSAkc2VsZWN0RWxlbWVudFxuICogQHBhcmFtIHtPYmplY3R9IG9wdGlvbnNcbiAqL1xuZnVuY3Rpb24gYWRkT3B0aW9ucyhzdGF0ZXNBcnJheSwgJHNlbGVjdEVsZW1lbnQsIG9wdGlvbnMpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBbXTtcblxuICAgIGNvbnRhaW5lci5wdXNoKGA8b3B0aW9uIHZhbHVlPVwiXCI+JHtzdGF0ZXNBcnJheS5wcmVmaXh9PC9vcHRpb24+YCk7XG5cbiAgICBpZiAoIV8uaXNFbXB0eSgkc2VsZWN0RWxlbWVudCkpIHtcbiAgICAgICAgXy5lYWNoKHN0YXRlc0FycmF5LnN0YXRlcywgKHN0YXRlT2JqKSA9PiB7XG4gICAgICAgICAgICBpZiAob3B0aW9ucy51c2VJZEZvclN0YXRlcykge1xuICAgICAgICAgICAgICAgIGNvbnRhaW5lci5wdXNoKGA8b3B0aW9uIHZhbHVlPVwiJHtzdGF0ZU9iai5pZH1cIj4ke3N0YXRlT2JqLm5hbWV9PC9vcHRpb24+YCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnRhaW5lci5wdXNoKGA8b3B0aW9uIHZhbHVlPVwiJHtzdGF0ZU9iai5uYW1lfVwiPiR7c3RhdGVPYmoubGFiZWwgPyBzdGF0ZU9iai5sYWJlbCA6IHN0YXRlT2JqLm5hbWV9PC9vcHRpb24+YCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgICRzZWxlY3RFbGVtZW50Lmh0bWwoY29udGFpbmVyLmpvaW4oJyAnKSk7XG4gICAgfVxufVxuXG4vKipcbiAqXG4gKiBAcGFyYW0ge2pRdWVyeX0gc3RhdGVFbGVtZW50XG4gKiBAcGFyYW0ge09iamVjdH0gY29udGV4dFxuICogQHBhcmFtIHtPYmplY3R9IG9wdGlvbnNcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGNhbGxiYWNrXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIChzdGF0ZUVsZW1lbnQsIGNvbnRleHQgPSB7fSwgb3B0aW9ucywgY2FsbGJhY2spIHtcbiAgICAvKipcbiAgICAgKiBCYWNrd2FyZHMgY29tcGF0aWJsZSBmb3IgdGhyZWUgcGFyYW1ldGVycyBpbnN0ZWFkIG9mIGZvdXJcbiAgICAgKlxuICAgICAqIEF2YWlsYWJsZSBvcHRpb25zOlxuICAgICAqXG4gICAgICogdXNlSWRGb3JTdGF0ZXMge0Jvb2x9IC0gR2VuZXJhdGVzIHN0YXRlcyBkcm9wZG93biB1c2luZyBpZCBmb3IgdmFsdWVzIGluc3RlYWQgb2Ygc3RyaW5nc1xuICAgICAqL1xuICAgIGlmICh0eXBlb2Ygb3B0aW9ucyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAvKiBlc2xpbnQtZGlzYWJsZSBuby1wYXJhbS1yZWFzc2lnbiAqL1xuICAgICAgICBjYWxsYmFjayA9IG9wdGlvbnM7XG4gICAgICAgIG9wdGlvbnMgPSB7fTtcbiAgICAgICAgLyogZXNsaW50LWVuYWJsZSBuby1wYXJhbS1yZWFzc2lnbiAqL1xuICAgIH1cblxuICAgICQoJ3NlbGVjdFtkYXRhLWZpZWxkLXR5cGU9XCJDb3VudHJ5XCJdJykub24oJ2NoYW5nZScsIGV2ZW50ID0+IHtcbiAgICAgICAgY29uc3QgY291bnRyeU5hbWUgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLnZhbCgpO1xuXG4gICAgICAgIGlmIChjb3VudHJ5TmFtZSA9PT0gJycpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHV0aWxzLmFwaS5jb3VudHJ5LmdldEJ5TmFtZShjb3VudHJ5TmFtZSwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICBzaG93QWxlcnRNb2RhbChjb250ZXh0LnN0YXRlX2Vycm9yKTtcbiAgICAgICAgICAgICAgICByZXR1cm4gY2FsbGJhY2soZXJyKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgJGN1cnJlbnRJbnB1dCA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScpO1xuXG4gICAgICAgICAgICBpZiAoIV8uaXNFbXB0eShyZXNwb25zZS5kYXRhLnN0YXRlcykpIHtcbiAgICAgICAgICAgICAgICAvLyBUaGUgZWxlbWVudCBtYXkgaGF2ZSBiZWVuIHJlcGxhY2VkIHdpdGggYSBzZWxlY3QsIHJlc2VsZWN0IGl0XG4gICAgICAgICAgICAgICAgY29uc3QgJHNlbGVjdEVsZW1lbnQgPSBtYWtlU3RhdGVSZXF1aXJlZCgkY3VycmVudElucHV0LCBjb250ZXh0KTtcblxuICAgICAgICAgICAgICAgIGFkZE9wdGlvbnMocmVzcG9uc2UuZGF0YSwgJHNlbGVjdEVsZW1lbnQsIG9wdGlvbnMpO1xuICAgICAgICAgICAgICAgIGNhbGxiYWNrKG51bGwsICRzZWxlY3RFbGVtZW50KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY29uc3QgbmV3RWxlbWVudCA9IG1ha2VTdGF0ZU9wdGlvbmFsKCRjdXJyZW50SW5wdXQsIGNvbnRleHQpO1xuXG4gICAgICAgICAgICAgICAgY2FsbGJhY2sobnVsbCwgbmV3RWxlbWVudCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH0pO1xufVxuIiwiY29uc3QgVFJBTlNMQVRJT05TID0gJ3RyYW5zbGF0aW9ucyc7XG5jb25zdCBpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5ID0gKGRpY3Rpb25hcnkpID0+ICEhT2JqZWN0LmtleXMoZGljdGlvbmFyeVtUUkFOU0xBVElPTlNdKS5sZW5ndGg7XG5jb25zdCBjaG9vc2VBY3RpdmVEaWN0aW9uYXJ5ID0gKC4uLmRpY3Rpb25hcnlKc29uTGlzdCkgPT4ge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZGljdGlvbmFyeUpzb25MaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGRpY3Rpb25hcnkgPSBKU09OLnBhcnNlKGRpY3Rpb25hcnlKc29uTGlzdFtpXSk7XG4gICAgICAgIGlmIChpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5KGRpY3Rpb25hcnkpKSB7XG4gICAgICAgICAgICByZXR1cm4gZGljdGlvbmFyeTtcbiAgICAgICAgfVxuICAgIH1cbn07XG5cbi8qKlxuICogZGVmaW5lcyBUcmFuc2xhdGlvbiBEaWN0aW9uYXJ5IHRvIHVzZVxuICogQHBhcmFtIGNvbnRleHQgcHJvdmlkZXMgYWNjZXNzIHRvIDMgdmFsaWRhdGlvbiBKU09OcyBmcm9tIGVuLmpzb246XG4gKiB2YWxpZGF0aW9uX21lc3NhZ2VzLCB2YWxpZGF0aW9uX2ZhbGxiYWNrX21lc3NhZ2VzIGFuZCBkZWZhdWx0X21lc3NhZ2VzXG4gKiBAcmV0dXJucyB7T2JqZWN0fVxuICovXG5leHBvcnQgY29uc3QgY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5ID0gKGNvbnRleHQpID0+IHtcbiAgICBjb25zdCB7IHZhbGlkYXRpb25EaWN0aW9uYXJ5SlNPTiwgdmFsaWRhdGlvbkZhbGxiYWNrRGljdGlvbmFyeUpTT04sIHZhbGlkYXRpb25EZWZhdWx0RGljdGlvbmFyeUpTT04gfSA9IGNvbnRleHQ7XG4gICAgY29uc3QgYWN0aXZlRGljdGlvbmFyeSA9IGNob29zZUFjdGl2ZURpY3Rpb25hcnkodmFsaWRhdGlvbkRpY3Rpb25hcnlKU09OLCB2YWxpZGF0aW9uRmFsbGJhY2tEaWN0aW9uYXJ5SlNPTiwgdmFsaWRhdGlvbkRlZmF1bHREaWN0aW9uYXJ5SlNPTik7XG4gICAgY29uc3QgbG9jYWxpemF0aW9ucyA9IE9iamVjdC52YWx1ZXMoYWN0aXZlRGljdGlvbmFyeVtUUkFOU0xBVElPTlNdKTtcbiAgICBjb25zdCB0cmFuc2xhdGlvbktleXMgPSBPYmplY3Qua2V5cyhhY3RpdmVEaWN0aW9uYXJ5W1RSQU5TTEFUSU9OU10pLm1hcChrZXkgPT4ga2V5LnNwbGl0KCcuJykucG9wKCkpO1xuXG4gICAgcmV0dXJuIHRyYW5zbGF0aW9uS2V5cy5yZWR1Y2UoKGFjYywga2V5LCBpKSA9PiB7XG4gICAgICAgIGFjY1trZXldID0gbG9jYWxpemF0aW9uc1tpXTtcbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICB9LCB7fSk7XG59O1xuIl0sIm5hbWVzIjpbImUiLCJ0IiwiciIsIlN5bWJvbCIsIm4iLCJpdGVyYXRvciIsIm8iLCJ0b1N0cmluZ1RhZyIsImkiLCJjIiwicHJvdG90eXBlIiwiR2VuZXJhdG9yIiwidSIsIk9iamVjdCIsImNyZWF0ZSIsIl9yZWdlbmVyYXRvckRlZmluZTIiLCJmIiwicCIsInkiLCJHIiwidiIsImEiLCJkIiwiYmluZCIsImxlbmd0aCIsImwiLCJUeXBlRXJyb3IiLCJjYWxsIiwiZG9uZSIsInZhbHVlIiwiR2VuZXJhdG9yRnVuY3Rpb24iLCJHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZSIsImdldFByb3RvdHlwZU9mIiwic2V0UHJvdG90eXBlT2YiLCJfX3Byb3RvX18iLCJkaXNwbGF5TmFtZSIsIl9yZWdlbmVyYXRvciIsInciLCJtIiwiZGVmaW5lUHJvcGVydHkiLCJfcmVnZW5lcmF0b3JEZWZpbmUiLCJfaW52b2tlIiwiZW51bWVyYWJsZSIsImNvbmZpZ3VyYWJsZSIsIndyaXRhYmxlIiwiYXN5bmNHZW5lcmF0b3JTdGVwIiwiUHJvbWlzZSIsInJlc29sdmUiLCJ0aGVuIiwiX2FzeW5jVG9HZW5lcmF0b3IiLCJhcmd1bWVudHMiLCJhcHBseSIsIl9uZXh0IiwiX3Rocm93Iiwic3dhbCIsIk1BSU5fUFJPRFVDVF9JRCIsIkZFRV9QUk9EVUNUX0lEIiwiQ1VTVE9NSVpBVElPTl9PUFRJT05fTkFNRVMiLCJDQVJUX0VORFBPSU5UIiwiREVGQVVMVF9GRUVfTk9URSIsIkZFRV9OT1RFX0NMQVNTIiwiUkVNT1ZBTF9NRVNTQUdFIiwiTVVUQVRJT05fREVCT1VOQ0VfTVMiLCJmZWVMaW5lSXRlbUlkcyIsIlNldCIsImdldEFjdGl2ZUNhcnQiLCJfZ2V0QWN0aXZlQ2FydCIsIl9jYWxsZWU1IiwicmVzcG9uc2UiLCJjYXJ0cyIsIl9jb250ZXh0NSIsImZldGNoIiwiY3JlZGVudGlhbHMiLCJoZWFkZXJzIiwiQWNjZXB0Iiwib2siLCJFcnJvciIsImpzb24iLCJBcnJheSIsImlzQXJyYXkiLCJnZXRBbGxMaW5lSXRlbXMiLCJjYXJ0IiwibGluZUl0ZW1zIiwiX2NhcnQkbGluZUl0ZW1zIiwiX2NhcnQkbGluZUl0ZW1zJHBoeXNpIiwicGh5c2ljYWxJdGVtcyIsIl9jYXJ0JGxpbmVJdGVtcyRkaWdpdCIsImRpZ2l0YWxJdGVtcyIsImNvbmNhdCIsIm5lZWRzRmVlIiwic29tZSIsIml0ZW0iLCJwcm9kdWN0SWQiLCJvcHRpb25zIiwib3B0aW9uIiwibmFtZSIsImluY2x1ZGVzIiwidHJpbSIsImZlZUV4aXN0cyIsImxvY2tGZWVVSSIsImNvbnRhaW5lciIsImZlZU5vdGUiLCJjbGVhciIsImZlZUl0ZW1zIiwiZmlsdGVyIiwiZm9yRWFjaCIsImxpbmVJdGVtSWQiLCJTdHJpbmciLCJpZCIsImFkZCIsInF0eUlucHV0IiwicXVlcnlTZWxlY3RvciIsInJvdyIsImNsb3Nlc3QiLCJmYWxsYmFja05vZGUiLCJyZW1vdmVCdXR0b24iLCJ1cGRhdGVyQnV0dG9ucyIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJxdWFudGl0eSIsInNldEF0dHJpYnV0ZSIsImNsYXNzTGlzdCIsImJ1dHRvbiIsInN0eWxlIiwiZGlzcGxheSIsIm5vdGVIb3N0Iiwibm90ZSIsImRvY3VtZW50IiwiY3JlYXRlRWxlbWVudCIsImNsYXNzTmFtZSIsImFwcGVuZENoaWxkIiwidGV4dENvbnRlbnQiLCJlZGl0QmxvY2siLCJlbnN1cmVGZWVJbnRlZ3JpdHkiLCJfeCIsIl94MiIsIl9lbnN1cmVGZWVJbnRlZ3JpdHkiLCJfY2FsbGVlNiIsImhlbHBlcnMiLCJfaGVscGVycyIsIl9oZWxwZXJzJGFkZEZlZUl0ZW0iLCJhZGRGZWVJdGVtIiwiX2hlbHBlcnMkcmVtb3ZlRmVlSXRlIiwicmVtb3ZlRmVlSXRlbXMiLCJmZWVSZXF1aXJlZCIsImZlZVByZXNlbnQiLCJfY29udGV4dDYiLCJzaG93RmVlTG9ja2VkTWVzc2FnZSIsImZpcmUiLCJ0ZXh0IiwiaWNvbiIsImdldExpbmVJdGVtSWRGcm9tRWxlbWVudCIsImVsZW1lbnQiLCJjYXJ0SXRlbUlkIiwiZ2V0QXR0cmlidXRlIiwiaW5pdEZlZUd1YXJkIiwiY2FydENvbnRlbnRTZWxlY3RvciIsImNhcnRDb250ZW50IiwiZmVlTm90ZVRleHQiLCJvbkNhcnRDaGFuZ2VkIiwibXV0YXRpb25UaW1lb3V0IiwibXV0YXRpb25JbkZsaWdodCIsInJlcnVuUmVxdWVzdGVkIiwiaGFuZGxlUmVtb3ZlQ2xpY2siLCJldmVudCIsImFjdGlvbmFibGUiLCJ0YXJnZXQiLCJjb250YWlucyIsImhhcyIsInByZXZlbnREZWZhdWx0Iiwic3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uIiwib2JzZXJ2ZXIiLCJNdXRhdGlvbk9ic2VydmVyIiwid2luZG93Iiwic2V0VGltZW91dCIsIl9jYWxsZWUiLCJfY29udGV4dCIsInJ1bkZlZUd1YXJkIiwiYWRkRXZlbnRMaXN0ZW5lciIsIm9ic2VydmUiLCJjaGlsZExpc3QiLCJzdWJ0cmVlIiwiX3J1bkZlZUd1YXJkIiwiX2NhbGxlZTQiLCJtdXRhdGVkIiwiX3QiLCJfdDIiLCJfY29udGV4dDQiLCJjb25zb2xlIiwiZXJyb3IiLCJfYWRkRmVlSXRlbSIsIl9jYWxsZWUyIiwiYWN0aXZlQ2FydCIsIl9jb250ZXh0MiIsIm1ldGhvZCIsImJvZHkiLCJKU09OIiwic3RyaW5naWZ5IiwibGluZV9pdGVtcyIsInByb2R1Y3RfaWQiLCJsb2NhdGlvbiIsInJlbG9hZCIsIl94MyIsIl9yZW1vdmVGZWVJdGVtcyIsIl9jYWxsZWUzIiwibGluZUl0ZW1JZHMiLCJfY29udGV4dDMiLCJtYXAiLCJsaW5lX2l0ZW1faWRzIiwiX3g0IiwicmVmcmVzaCIsImRlc3Ryb3kiLCJyZW1vdmVFdmVudExpc3RlbmVyIiwiZGlzY29ubmVjdCIsIlBhZ2VNYW5hZ2VyIiwiY2hlY2tJc0dpZnRDZXJ0VmFsaWQiLCJjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkiLCJ1dGlscyIsIlNoaXBwaW5nRXN0aW1hdG9yIiwiZGVmYXVsdE1vZGFsIiwiTW9kYWxFdmVudHMiLCJDYXJ0SXRlbURldGFpbHMiLCJDYXJ0IiwiX1BhZ2VNYW5hZ2VyIiwiX2luaGVyaXRzTG9vc2UiLCJfcHJvdG8iLCJvblJlYWR5IiwiX3RoaXMiLCIkbW9kYWwiLCIkY2FydFBhZ2VDb250ZW50IiwiJCIsIiRjYXJ0Q29udGVudCIsIiRjYXJ0TWVzc2FnZXMiLCIkY2FydFRvdGFscyIsIiRjYXJ0QWRkaXRpb25hbENoZWNrb3V0QnRucyIsIiRvdmVybGF5IiwiaGlkZSIsIiRhY3RpdmVDYXJ0SXRlbUlkIiwiJGFjdGl2ZUNhcnRJdGVtQnRuQWN0aW9uIiwiZmVlR3VhcmQiLCJyZW1vdmUiLCJyZWZyZXNoQ29udGVudCIsInNldEFwcGxlUGF5U3VwcG9ydCIsImJpbmRFdmVudHMiLCJBcHBsZVBheVNlc3Npb24iLCJhZGRDbGFzcyIsImNhcnRVcGRhdGUiLCIkdGFyZ2V0IiwiX3RoaXMyIiwiaXRlbUlkIiwiZGF0YSIsIiRlbCIsIm9sZFF0eSIsInBhcnNlSW50IiwidmFsIiwibWF4UXR5IiwibWluUXR5IiwibWluRXJyb3IiLCJtYXhFcnJvciIsIm5ld1F0eSIsInNob3ciLCJhcGkiLCJpdGVtVXBkYXRlIiwiZXJyIiwic3RhdHVzIiwiZXJyb3JzIiwiam9pbiIsImNhcnRVcGRhdGVRdHlUZXh0Q2hhbmdlIiwicHJlVmFsIiwiX3RoaXMzIiwiTnVtYmVyIiwiaW52YWxpZEVudHJ5IiwiY29udGV4dCIsImludmFsaWRFbnRyeU1lc3NhZ2UiLCJyZXBsYWNlIiwiY2FydFJlbW92ZUl0ZW0iLCJfdGhpczQiLCJpdGVtUmVtb3ZlIiwiY2FydEVkaXRPcHRpb25zIiwiX3RoaXM1IiwiYXNzaWduIiwicHJvZHVjdEZvckNoYW5nZUlkIiwibW9kYWwiLCJ0ZW1wbGF0ZSIsIm9wZW4iLCJmaW5kIiwicHJvZHVjdEF0dHJpYnV0ZXMiLCJjb25maWd1cmVJbkNhcnQiLCJ1cGRhdGVDb250ZW50IiwiY29udGVudCIsIm9wdGlvbkNoYW5nZUhhbmRsZXIiLCIkcHJvZHVjdE9wdGlvbnNDb250YWluZXIiLCJtb2RhbEJvZHlSZXNlcnZlZEhlaWdodCIsIm91dGVySGVpZ2h0IiwiY3NzIiwiaGFzQ2xhc3MiLCJvbmUiLCJvcGVuZWQiLCJwcm9kdWN0RGV0YWlscyIsImJpbmRHaWZ0V3JhcHBpbmdGb3JtIiwiaG9va3MiLCJvbiIsImN1cnJlbnRUYXJnZXQiLCIkZm9ybSIsIiRzdWJtaXQiLCIkbWVzc2FnZUJveCIsIm9wdGlvbkNoYW5nZSIsInNlcmlhbGl6ZSIsInJlc3VsdCIsInB1cmNoYXNpbmdfbWVzc2FnZSIsInByb3AiLCJwdXJjaGFzYWJsZSIsImluc3RvY2siLCJfdGhpczYiLCIkY2FydEl0ZW1zUm93cyIsIiRjYXJ0UGFnZVRpdGxlIiwidG90YWxzIiwicGFnZVRpdGxlIiwic3RhdHVzTWVzc2FnZXMiLCJhZGRpdGlvbmFsQ2hlY2tvdXRCdXR0b25zIiwiZ2V0Q29udGVudCIsImh0bWwiLCJyZXBsYWNlV2l0aCIsInRyaWdnZXIiLCJiaW5kQ2FydEV2ZW50cyIsIl90aGlzNyIsImRlYm91bmNlVGltZW91dCIsIl9iaW5kIiwiX2RlYm91bmNlIiwib25RdHlGb2N1cyIsImNoYW5nZSIsInN0cmluZyIsInNob3dDYW5jZWxCdXR0b24iLCJjYW5jZWxCdXR0b25UZXh0IiwiYmluZFByb21vQ29kZUV2ZW50cyIsIl90aGlzOCIsIiRjb3Vwb25Db250YWluZXIiLCIkY291cG9uRm9ybSIsIiRjb2RlSW5wdXQiLCJjb2RlIiwiYXBwbHlDb2RlIiwiYmluZEdpZnRDZXJ0aWZpY2F0ZUV2ZW50cyIsIl90aGlzOSIsIiRjZXJ0Q29udGFpbmVyIiwiJGNlcnRGb3JtIiwiJGNlcnRJbnB1dCIsInRvZ2dsZSIsInZhbGlkYXRpb25EaWN0aW9uYXJ5IiwiaW52YWxpZF9naWZ0X2NlcnRpZmljYXRlIiwiYXBwbHlHaWZ0Q2VydGlmaWNhdGUiLCJyZXNwIiwiYmluZEdpZnRXcmFwcGluZ0V2ZW50cyIsIl90aGlzMCIsImdldEl0ZW1HaWZ0V3JhcHBpbmdPcHRpb25zIiwiJHNlbGVjdCIsImluZGV4IiwiYWxsb3dNZXNzYWdlIiwidG9nZ2xlVmlld3MiLCIkc2luZ2xlRm9ybSIsIiRtdWx0aUZvcm0iLCJzaGlwcGluZ0Vycm9yTWVzc2FnZXMiLCJjb3VudHJ5Iiwic2hpcHBpbmdDb3VudHJ5RXJyb3JNZXNzYWdlIiwicHJvdmluY2UiLCJzaGlwcGluZ1Byb3ZpbmNlRXJyb3JNZXNzYWdlIiwic2hpcHBpbmdFc3RpbWF0b3IiLCJkZWZhdWx0Iiwic3RhdGVDb3VudHJ5Iiwibm9kIiwiVmFsaWRhdG9ycyIsImFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UiLCJjb2xsYXBzaWJsZUZhY3RvcnkiLCIkZWxlbWVudCIsIiRzdGF0ZSIsImlzRXN0aW1hdG9yRm9ybU9wZW5lZCIsImluaXRGb3JtVmFsaWRhdGlvbiIsImJpbmRTdGF0ZUNvdW50cnlDaGFuZ2UiLCJiaW5kRXN0aW1hdG9yRXZlbnRzIiwic2hpcHBpbmdFc3RpbWF0b3JBbGVydCIsInNoaXBwaW5nVmFsaWRhdG9yIiwic3VibWl0IiwidGFwIiwiYXR0ciIsInJlbW92ZUF0dHIiLCJwZXJmb3JtQ2hlY2siLCJhcmVBbGwiLCJiaW5kVmFsaWRhdGlvbiIsImJpbmRTdGF0ZVZhbGlkYXRpb24iLCJiaW5kVVBTUmF0ZXMiLCJzZWxlY3RvciIsInZhbGlkYXRlIiwiY2IiLCJjb3VudHJ5SWQiLCJpc05hTiIsImVycm9yTWVzc2FnZSIsIiRlbGUiLCJlbGVWYWwiLCJVUFNSYXRlVG9nZ2xlIiwiJGVzdGltYXRvckZvcm1VcHMiLCIkZXN0aW1hdG9yRm9ybURlZmF1bHQiLCJ0b2dnbGVDbGFzcyIsIiRsYXN0IiwidXNlSWRGb3JTdGF0ZXMiLCJmaWVsZCIsIiRmaWVsZCIsImdldFN0YXR1cyIsImlzIiwiY2xlYW5VcFN0YXRlVmFsaWRhdGlvbiIsInJlbW92ZUNsYXNzIiwidG9nZ2xlRXN0aW1hdG9yRm9ybVN0YXRlIiwidG9nZ2xlQnV0dG9uIiwiYnV0dG9uU2VsZWN0b3IiLCIkdG9nZ2xlQ29udGFpbmVyIiwiY2hhbmdlQXR0cmlidXRlc09uVG9nZ2xlIiwic2VsZWN0b3JUb0FjdGl2YXRlIiwiJGVzdGltYXRvckNvbnRhaW5lciIsIiRlc3RpbWF0b3JGb3JtIiwicGFyYW1zIiwiY291bnRyeV9pZCIsInN0YXRlX2lkIiwiY2l0eSIsInppcF9jb2RlIiwiZ2V0U2hpcHBpbmdRdW90ZXMiLCJjbGlja0V2ZW50IiwicXVvdGVJZCIsInN1Ym1pdFNoaXBwaW5nUXVvdGUiLCJQcm9kdWN0RGV0YWlsc0Jhc2UiLCJvcHRpb25DaGFuZ2VEZWNvcmF0b3IiLCJpc0Jyb3dzZXJJRSIsImNvbnZlcnRJbnRvQXJyYXkiLCJfUHJvZHVjdERldGFpbHNCYXNlIiwiJHNjb3BlIiwicHJvZHVjdEF0dHJpYnV0ZXNEYXRhIiwiJHByb2R1Y3RPcHRpb25zRWxlbWVudCIsImhhc09wdGlvbnMiLCJoYXNEZWZhdWx0T3B0aW9ucyIsInNldFByb2R1Y3RWYXJpYW50Iiwib3B0aW9uQ2hhbmdlQ2FsbGJhY2siLCJfaXNFbXB0eSIsInVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzIiwidW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcyIsImVhY2giLCJvcHRpb25MYWJlbCIsImNoaWxkcmVuIiwiaW5uZXJUZXh0Iiwib3B0aW9uVGl0bGUiLCJzcGxpdCIsInJlcXVpcmVkIiwidG9Mb3dlckNhc2UiLCJ0eXBlIiwicHVzaCIsImlzU2F0aXNmaWVkIiwiZnJvbSIsImV2ZXJ5Iiwic2VsZWN0Iiwic2VsZWN0ZWRJbmRleCIsImRhdGVTdHJpbmciLCJ4IiwiY2hlY2tlZCIsImdldFNlbGVjdGVkT3B0aW9uTGFiZWwiLCJwcm9kdWN0VmFyaWFudHNsaXN0IiwibWF0Y2hMYWJlbEZvckNoZWNrZWRJbnB1dCIsImlucHQiLCJkYXRhc2V0IiwicHJvZHVjdEF0dHJpYnV0ZVZhbHVlIiwibGFiZWwiLCJsYWJlbHMiLCJ0aXRsZSIsInByb2R1Y3RWYXJpYW50Iiwic29ydCIsInZpZXciLCJwcm9kdWN0TmFtZSIsIm1hdGNoIiwiY2FyZCIsImNlcnQiLCJpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkIiwic2hvd0FsZXJ0TW9kYWwiLCJtYWtlU3RhdGVSZXF1aXJlZCIsInN0YXRlRWxlbWVudCIsImF0dHJzIiwiX3RyYW5zZm9ybSIsInJldCIsInJlcGxhY2VtZW50QXR0cmlidXRlcyIsIiRuZXdFbGVtZW50IiwiJGhpZGRlbklucHV0IiwicHJldiIsImFwcGVuZCIsIm1ha2VTdGF0ZU9wdGlvbmFsIiwiYWRkT3B0aW9ucyIsInN0YXRlc0FycmF5IiwiJHNlbGVjdEVsZW1lbnQiLCJwcmVmaXgiLCJfZWFjaCIsInN0YXRlcyIsInN0YXRlT2JqIiwiY2FsbGJhY2siLCJjb3VudHJ5TmFtZSIsImdldEJ5TmFtZSIsInN0YXRlX2Vycm9yIiwiJGN1cnJlbnRJbnB1dCIsIm5ld0VsZW1lbnQiLCJUUkFOU0xBVElPTlMiLCJpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5IiwiZGljdGlvbmFyeSIsImtleXMiLCJjaG9vc2VBY3RpdmVEaWN0aW9uYXJ5IiwicGFyc2UiLCJ1bmRlZmluZWQiLCJ2YWxpZGF0aW9uRGljdGlvbmFyeUpTT04iLCJ2YWxpZGF0aW9uRmFsbGJhY2tEaWN0aW9uYXJ5SlNPTiIsInZhbGlkYXRpb25EZWZhdWx0RGljdGlvbmFyeUpTT04iLCJhY3RpdmVEaWN0aW9uYXJ5IiwibG9jYWxpemF0aW9ucyIsInZhbHVlcyIsInRyYW5zbGF0aW9uS2V5cyIsImtleSIsInBvcCIsInJlZHVjZSIsImFjYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9