import swal from '../theme/global/sweet-alert';

const DEBUG_FEE_GUARD = true;
const MAIN_PRODUCT_ID = 107;
const FEE_PRODUCT_ID = 114;
const CUSTOMIZATION_OPTION_NAMES = ['text', 'backText'];
const CART_ENDPOINT =
  '/api/storefront/carts?include=lineItems.physicalItems.options,lineItems.digitalItems.options';
const DEFAULT_FEE_NOTE = 'Customization fee (auto-added)';
const FEE_NOTE_CLASS = 'fee-guard-note';
const REMOVAL_MESSAGE =
  'Customization fee cannot be removed directly. Remove the main item to remove customization.';
const MUTATION_DEBOUNCE_MS = 250;

const feeLineItemIds = new Set();
const LOG_PREFIX = '[FeeGuard]';

// Track if global sync is in progress to prevent duplicate runs
let globalSyncInProgress = false;

const log = (...args) => {
  if (DEBUG_FEE_GUARD) {
    console.log(LOG_PREFIX, ...args);
  }
};

const warn = (...args) => {
  if (DEBUG_FEE_GUARD) {
    console.warn(LOG_PREFIX, ...args);
  }
};

const errorLog = (...args) => {
  if (DEBUG_FEE_GUARD) {
    console.error(LOG_PREFIX, ...args);
  }
};

/**
 * Fetches the active storefront cart with options expanded.
 * @returns {Promise<Object|null>}
 */
export async function getActiveCart() {
  const response = await fetch(CART_ENDPOINT, {
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Unable to load cart data.');
  }

  const carts = await response.json();
  const cart = Array.isArray(carts) && carts.length ? carts[0] : null;
  log('Fetched cart payload', cart);
  return cart;
}

/**
 * Normalizes physical and digital line items into a single list.
 * @param {Object|null} cart
 * @returns {Array}
 */
export function getAllLineItems(cart) {
  if (!cart || !cart.lineItems) {
    return [];
  }

  const { physicalItems = [], digitalItems = [] } = cart.lineItems;
  return [...physicalItems, ...digitalItems];
}

/**
 * Returns total quantity of main items with customization.
 * @param {Object|null} cart
 * @returns {number}
 */
export function getCustomizationQuantity(cart) {
  const lineItems = getAllLineItems(cart);

  return lineItems.reduce((total, item) => {
    if (item.productId !== MAIN_PRODUCT_ID || !Array.isArray(item.options)) {
      return total;
    }

    const hasCustomization = item.options.some((option) => {
      if (!option || !option.name) {
        return false;
      }

      if (!CUSTOMIZATION_OPTION_NAMES.includes(option.name)) {
        return false;
      }

      const value = typeof option.value === 'string' ? option.value.trim() : '';
      return value.length > 0;
    });

    if (!hasCustomization) {
      return total;
    }

    const qty = Number.isFinite(item.quantity)
      ? item.quantity
      : parseInt(item.quantity, 10);
    return total + (Number.isFinite(qty) ? qty : 0);
  }, 0);
}

/**
 * Determines if any main product line item has populated customization options.
 * @param {Object|null} cart
 * @returns {boolean}
 */
export function needsFee(cart) {
  const lineItems = getAllLineItems(cart);
  lineItems.forEach((item) => {
    log('Inspecting line item', {
      id: item.id,
      productId: item.productId,
      options: item.options,
    });
  });

  const quantity = getCustomizationQuantity(cart);
  log('needsFee evaluation', quantity > 0);
  return quantity > 0;
}

/**
 * True when any fee product line item exists.
 * @param {Object|null} cart
 * @returns {boolean}
 */
export function feeExists(cart) {
  const exists = getAllLineItems(cart).some(
    (item) => item.productId === FEE_PRODUCT_ID
  );
  log('feeExists evaluation', exists);
  return exists;
}

/**
 * Locks the fee UI: hides remove button, disables qty, adds helper note.
 * @param {Object|null} cart
 * @param {HTMLElement|null} container
 * @param {string} feeNote
 */
export function lockFeeUI(cart, container, feeNote = DEFAULT_FEE_NOTE) {
  feeLineItemIds.clear();

  if (!cart || !container) {
    return;
  }

  const feeItems = getAllLineItems(cart).filter(
    (item) => item.productId === FEE_PRODUCT_ID
  );

  feeItems.forEach((item) => {
    const lineItemId = String(item.id);
    feeLineItemIds.add(lineItemId);

    const qtyInput = container.querySelector(`#qty-${lineItemId}`);
    let row = null;

    if (qtyInput) {
      row = qtyInput.closest('[data-item-row]');
    } else {
      const fallbackNode = container.querySelector(
        `[data-cart-itemid='${lineItemId}']`
      );
      row = fallbackNode ? fallbackNode.closest('[data-item-row]') : null;
    }
    const removeButton = container.querySelector(
      `.cart-remove[data-cart-itemid='${lineItemId}']`
    );
    const updaterButtons = container.querySelectorAll(
      `[data-cart-update][data-cart-itemid='${lineItemId}']`
    );

    if (qtyInput) {
      qtyInput.value = item.quantity;
      qtyInput.setAttribute('disabled', 'disabled');
      qtyInput.classList.add('is-disabled');
    }

    updaterButtons.forEach((button) => {
      button.setAttribute('disabled', 'disabled');
      button.classList.add('is-disabled');
    });

    if (removeButton) {
      removeButton.style.display = 'none';
      removeButton.setAttribute('aria-hidden', 'true');
    }

    if (row) {
      row.setAttribute('data-fee-item', 'true');
      const noteHost = row.querySelector('.cart-item-title');

      if (noteHost) {
        let note = noteHost.querySelector(`.${FEE_NOTE_CLASS}`);

        if (!note) {
          note = document.createElement('p');
          note.className = `cart-item-note ${FEE_NOTE_CLASS}`;
          noteHost.appendChild(note);
        }

        note.textContent = feeNote;
      }

      const editBlock = row.querySelector('.cart-preview-list-edit');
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
export async function ensureFeeIntegrity(cart, helpers = {}) {
  if (!cart) {
    return false;
  }

  const {
    addFeeItem = () => Promise.resolve(),
    removeFeeItems = () => Promise.resolve(),
    updateFeeItem = () => Promise.resolve(),
  } = helpers;
  const desiredQuantity = getCustomizationQuantity(cart);
  const feeItems = getAllLineItems(cart).filter(
    (item) => item.productId === FEE_PRODUCT_ID
  );
  const feePresent = feeItems.length > 0;

  log('Integrity check', { desiredQuantity, feePresent });

  if (desiredQuantity <= 0 && feePresent) {
    log('Attempting to remove fee item(s)');
    await removeFeeItems(cart);
    return true;
  }

  if (desiredQuantity > 0 && !feePresent) {
    log('Attempting to add fee item');
    await addFeeItem(cart, desiredQuantity);
    return true;
  }

  if (desiredQuantity > 0 && feePresent) {
    const [primaryFee, ...extraFees] = feeItems;
    let mutated = false;

    if (extraFees.length) {
      const extraIds = extraFees.map((item) => item.id);
      log('Removing extra fee items', extraIds);
      await removeFeeItems(cart, extraIds);
      mutated = true;
    }

    if (primaryFee && primaryFee.quantity !== desiredQuantity) {
      log('Updating fee quantity', {
        lineItemId: primaryFee.id,
        from: primaryFee.quantity,
        to: desiredQuantity,
      });
      await updateFeeItem(cart, primaryFee.id, desiredQuantity);
      mutated = true;
    }

    return mutated;
  }

  return false;
}

function showFeeLockedMessage() {
  swal.fire({
    text: REMOVAL_MESSAGE,
    icon: 'info',
  });
}

function getLineItemIdFromElement(element) {
  if (!element) {
    return null;
  }

  const cartItemId = element.getAttribute('data-cart-itemid');
  if (cartItemId) {
    return String(cartItemId);
  }

  const row = element.closest('[data-item-row]');
  const qtyInput = row
    ? row.querySelector('.cart-item-qty-input[data-cart-itemid]')
    : null;
  return qtyInput ? String(qtyInput.getAttribute('data-cart-itemid')) : null;
}

export default function initFeeGuard(options = {}) {
  const cartContentSelector =
    options.cartContentSelector || '[data-cart-content]';
  const cartContent = document.querySelector(cartContentSelector);

  if (!cartContent) {
    return null;
  }

  const feeNote = options.feeNoteText || DEFAULT_FEE_NOTE;
  const onCartChanged =
    typeof options.onCartChanged === 'function' ? options.onCartChanged : null;
  let mutationTimeout = null;
  let mutationInFlight = false;
  let rerunRequested = false;

  const handleRemoveClick = (event) => {
    const actionable = event.target.closest('.cart-remove, [data-cart-remove]');
    if (!actionable || !cartContent.contains(actionable)) {
      return;
    }

    const lineItemId = getLineItemIdFromElement(actionable);

    if (!lineItemId || !feeLineItemIds.has(lineItemId)) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    log('Blocked removal of fee line item', lineItemId);
    showFeeLockedMessage();
  };

  const observer = new MutationObserver(() => {
    log('Cart DOM mutation detected');
    if (mutationTimeout !== null) {
      return;
    }

    mutationTimeout = window.setTimeout(async () => {
      mutationTimeout = null;
      await runFeeGuard();
    }, MUTATION_DEBOUNCE_MS);
  });

  cartContent.addEventListener('click', handleRemoveClick, true);
  observer.observe(cartContent, { childList: true, subtree: true });

  async function runFeeGuard() {
    log('Running fee guard cycle');
    if (mutationInFlight) {
      rerunRequested = true;
      return;
    }

    let cart;

    try {
      cart = await getActiveCart();
    } catch (error) {
      errorLog('Error loading cart', error);
      return;
    }

    lockFeeUI(cart, cartContent, feeNote);

    mutationInFlight = true;
    try {
      const mutated = await ensureFeeIntegrity(cart, {
        addFeeItem: async (activeCart, quantity) => {
          await fetch(`/api/storefront/carts/${activeCart.id}/items`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              line_items: [
                {
                  product_id: FEE_PRODUCT_ID,
                  quantity,
                },
              ],
            }),
          });

          if (onCartChanged) {
            onCartChanged();
          } else {
            window.location.reload();
          }
        },
        removeFeeItems: async (activeCart, lineItemIds = null) => {
          const feeItems = getAllLineItems(activeCart).filter(
            (item) => item.productId === FEE_PRODUCT_ID
          );
          const targetIds = Array.isArray(lineItemIds)
            ? lineItemIds
            : feeItems.map((item) => item.id);

          if (!targetIds.length) {
            return;
          }

          await fetch(`/api/storefront/carts/${activeCart.id}/items`, {
            method: 'DELETE',
            credentials: 'same-origin',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              line_item_ids: targetIds,
            }),
          });

          if (onCartChanged) {
            onCartChanged(true);
          } else {
            window.location.reload();
          }
        },
        updateFeeItem: async (activeCart, lineItemId, quantity) => {
          await fetch(
            `/api/storefront/carts/${activeCart.id}/items/${lineItemId}`,
            {
              method: 'PUT',
              credentials: 'same-origin',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                lineItem: {
                  productId: FEE_PRODUCT_ID,
                  quantity,
                },
              }),
            }
          );

          if (onCartChanged) {
            onCartChanged();
          } else {
            window.location.reload();
          }
        },
      });

      if (!mutated) {
        mutationInFlight = false;
        return;
      }
    } catch (error) {
      errorLog('Fee integrity enforcement error', error);
    }

    mutationInFlight = false;

    if (rerunRequested) {
      rerunRequested = false;
      window.setTimeout(runFeeGuard, MUTATION_DEBOUNCE_MS);
    }
  }

  // Initial run
  log('Initializing fee guard', { options });
  runFeeGuard();

  return {
    refresh: runFeeGuard,
    destroy() {
      cartContent.removeEventListener('click', handleRemoveClick, true);
      observer.disconnect();
    },
  };
}

/**
 * Global fee sync - ensures fee integrity on any page.
 * Call this on page load to ensure fee is in cart before checkout.
 * Does not reload the page - just silently ensures cart has correct fee.
 * @returns {Promise<boolean>} True if cart was modified
 */
export async function syncFeeGlobally() {
  if (globalSyncInProgress) {
    log('Global sync already in progress, skipping');
    return false;
  }

  globalSyncInProgress = true;
  log('Running global fee sync');

  try {
    const cart = await getActiveCart();

    if (!cart) {
      log('No active cart found');
      globalSyncInProgress = false;
      return false;
    }

    const desiredQuantity = getCustomizationQuantity(cart);
    const feeItems = getAllLineItems(cart).filter(
      (item) => item.productId === FEE_PRODUCT_ID
    );
    const feePresent = feeItems.length > 0;
    const currentFeeQty = feePresent
      ? feeItems.reduce((sum, item) => sum + item.quantity, 0)
      : 0;

    log('Global sync check', { desiredQuantity, feePresent, currentFeeQty });

    // Case 1: Need fee but none exists - add it
    if (desiredQuantity > 0 && !feePresent) {
      log('Global sync: Adding missing fee item');
      await fetch(`/api/storefront/carts/${cart.id}/items`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          line_items: [
            {
              product_id: FEE_PRODUCT_ID,
              quantity: desiredQuantity,
            },
          ],
        }),
      });
      globalSyncInProgress = false;
      return true;
    }

    // Case 2: Have fee but shouldn't - remove it
    if (desiredQuantity <= 0 && feePresent) {
      log('Global sync: Removing unnecessary fee item(s)');
      const targetIds = feeItems.map((item) => item.id);
      for (const itemId of targetIds) {
        await fetch(`/api/storefront/carts/${cart.id}/items/${itemId}`, {
          method: 'DELETE',
          credentials: 'same-origin',
          headers: {
            Accept: 'application/json',
          },
        });
      }
      globalSyncInProgress = false;
      return true;
    }

    // Case 3: Have fee but wrong quantity - update it
    if (desiredQuantity > 0 && feePresent) {
      const [primaryFee, ...extraFees] = feeItems;

      // Remove extra fee items if any
      if (extraFees.length > 0) {
        log('Global sync: Removing extra fee items');
        for (const item of extraFees) {
          await fetch(`/api/storefront/carts/${cart.id}/items/${item.id}`, {
            method: 'DELETE',
            credentials: 'same-origin',
            headers: {
              Accept: 'application/json',
            },
          });
        }
      }

      // Update quantity if needed
      if (primaryFee && primaryFee.quantity !== desiredQuantity) {
        log('Global sync: Updating fee quantity', {
          from: primaryFee.quantity,
          to: desiredQuantity,
        });
        await fetch(`/api/storefront/carts/${cart.id}/items/${primaryFee.id}`, {
          method: 'PUT',
          credentials: 'same-origin',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            lineItem: {
              productId: FEE_PRODUCT_ID,
              quantity: desiredQuantity,
            },
          }),
        });
        globalSyncInProgress = false;
        return true;
      }

      if (extraFees.length > 0) {
        globalSyncInProgress = false;
        return true;
      }
    }

    log('Global sync: Cart fee state is correct');
    globalSyncInProgress = false;
    return false;
  } catch (error) {
    errorLog('Global sync error', error);
    globalSyncInProgress = false;
    return false;
  }
}
