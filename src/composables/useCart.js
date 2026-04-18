import { computed, readonly, ref } from 'vue'

const CART_KEY = 'ecommerce-cart-items'
const cartItems = ref([])
let initialized = false

function loadCart() {
  if (initialized) return
  initialized = true

  const raw = localStorage.getItem(CART_KEY)
  if (!raw) return

  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      cartItems.value = parsed
    }
  } catch (_err) {
    cartItems.value = []
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems.value))
}

function addItem(product) {
  const found = cartItems.value.find((item) => item.id === product.id)

  if (found) {
    found.quantity += 1
    saveCart()
    return
  }

  cartItems.value.push({
    id: product.id,
    name: product.name,
    price: Number(product.price || 0),
    image: product.images?.[0] || '',
    quantity: 1
  })

  saveCart()
}

function updateQuantity(id, quantity) {
  const item = cartItems.value.find((entry) => entry.id === id)
  if (!item) return

  item.quantity = Math.max(1, Number(quantity) || 1)
  saveCart()
}

function removeItem(id) {
  cartItems.value = cartItems.value.filter((item) => item.id !== id)
  saveCart()
}

function clearCart() {
  cartItems.value = []
  saveCart()
}

export function useCart() {
  loadCart()

  const itemCount = computed(() =>
    cartItems.value.reduce((acc, item) => acc + Number(item.quantity || 0), 0)
  )

  const total = computed(() =>
    cartItems.value.reduce(
      (acc, item) => acc + Number(item.price || 0) * Number(item.quantity || 0),
      0
    )
  )

  return {
    cartItems: readonly(cartItems),
    itemCount,
    total,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  }
}
