<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/ui/AppIcon.vue'
import { useCart } from '../composables/useCart'

const router = useRouter()
const cart = useCart()
const receipt = ref(null)

const checkoutForm = reactive({
  fullName: '',
  city: '',
  address: '',
  shippingType: 'standard'
})

const shippingCatalog = {
  standard: { label: 'Envio estandar (48h)', cost: 12 },
  express: { label: 'Envio express (24h)', cost: 28 },
  pickup: { label: 'Recojo en tienda', cost: 0 }
}

const canCheckout = computed(() => cart.cartItems.value.length > 0)
const shippingCost = computed(() => shippingCatalog[checkoutForm.shippingType].cost)
const grandTotal = computed(() => Number(cart.total.value) + Number(shippingCost.value))

const isFormValid = computed(
  () =>
    Boolean(checkoutForm.fullName.trim()) &&
    Boolean(checkoutForm.city.trim()) &&
    Boolean(checkoutForm.address.trim()) &&
    canCheckout.value
)

function formatMoney(value) {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
    minimumFractionDigits: 2
  }).format(Number(value || 0))
}

function itemSubtotal(item) {
  return Number(item.price || 0) * Number(item.quantity || 0)
}

function increase(item) {
  cart.updateQuantity(item.id, Number(item.quantity) + 1)
}

function decrease(item) {
  cart.updateQuantity(item.id, Number(item.quantity) - 1)
}

function completeDemoOrder() {
  if (!isFormValid.value) return

  receipt.value = {
    orderCode: `DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toLocaleString('es-BO'),
    customer: checkoutForm.fullName,
    city: checkoutForm.city,
    address: checkoutForm.address,
    shippingLabel: shippingCatalog[checkoutForm.shippingType].label,
    items: cart.itemCount.value,
    subtotal: Number(cart.total.value),
    shipping: Number(shippingCost.value),
    total: Number(grandTotal.value)
  }

  cart.clearCart()

  checkoutForm.fullName = ''
  checkoutForm.city = ''
  checkoutForm.address = ''
  checkoutForm.shippingType = 'standard'
}
</script>

<template>
  <section class="checkout-wrap">
    <article class="card checkout-header">
      <div>
        <p class="kicker">Checkout Demo</p>
        <h2>Resumen de compra</h2>
        <p>Vista de demostracion para presentar el flujo e-commerce sin pago real.</p>
      </div>
      <button class="secondary" type="button" @click="router.push('/store')">
        <AppIcon name="store" :size="16" />
        Volver a tienda
      </button>
    </article>

    <article class="card checkout-grid">
      <div class="checkout-list">
        <h3>Productos seleccionados</h3>

        <p v-if="!cart.cartItems.value.length">Tu carrito esta vacio.</p>

        <div v-for="item in cart.cartItems.value" :key="item.id" class="checkout-item">
          <img :src="item.image || 'https://placehold.co/100x80/6d28d9/ffffff?text=Producto'" :alt="item.name" />

          <div>
            <p class="checkout-item-name">{{ item.name }}</p>
            <p class="checkout-item-price">{{ formatMoney(item.price) }}</p>
            <p class="checkout-item-subtotal">
              Subtotal: <strong>{{ formatMoney(itemSubtotal(item)) }}</strong>
            </p>

            <div class="actions">
              <button type="button" class="btn-sm btn-soft" @click="decrease(item)">
                <AppIcon name="minus" :size="14" />
              </button>
              <span class="qty-label">{{ item.quantity }}</span>
              <button type="button" class="btn-sm btn-soft" @click="increase(item)">
                <AppIcon name="plus" :size="14" />
              </button>
              <button type="button" class="btn-sm btn-danger" @click="cart.removeItem(item.id)">
                <AppIcon name="trash" :size="14" />
                Quitar
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside class="checkout-summary card-soft">
        <h3>Direccion y envio</h3>

        <label>
          Nombre completo
          <input v-model="checkoutForm.fullName" placeholder="Ej: Ana Perez" />
        </label>

        <label>
          Ciudad
          <input v-model="checkoutForm.city" placeholder="Ej: La Paz" />
        </label>

        <label>
          Direccion de entrega
          <input v-model="checkoutForm.address" placeholder="Ej: Av. Siempre Viva 123" />
        </label>

        <label>
          Tipo de envio
          <select v-model="checkoutForm.shippingType">
            <option value="standard">{{ shippingCatalog.standard.label }} - {{ formatMoney(shippingCatalog.standard.cost) }}</option>
            <option value="express">{{ shippingCatalog.express.label }} - {{ formatMoney(shippingCatalog.express.cost) }}</option>
            <option value="pickup">{{ shippingCatalog.pickup.label }} - {{ formatMoney(shippingCatalog.pickup.cost) }}</option>
          </select>
        </label>

        <div class="checkout-total-box">
          <p>Items: <strong>{{ cart.itemCount }}</strong></p>
          <p>Subtotal: <strong>{{ formatMoney(cart.total) }}</strong></p>
          <p>Envio: <strong>{{ formatMoney(shippingCost) }}</strong></p>
          <p>Total final: <strong>{{ formatMoney(grandTotal) }}</strong></p>
        </div>

        <div class="actions" style="margin-top: 0.8rem">
          <button type="button" :disabled="!isFormValid" @click="completeDemoOrder">
            <AppIcon name="checkout" :size="15" />
            Confirmar pedido demo
          </button>
          <button type="button" class="secondary" :disabled="!canCheckout" @click="cart.clearCart()">
            Limpiar carrito
          </button>
        </div>
      </aside>
    </article>

    <article v-if="receipt" class="card receipt-card">
      <div class="receipt-head">
        <h3>Comprobante Demo</h3>
        <span class="store-badge">{{ receipt.orderCode }}</span>
      </div>
      <p><strong>Fecha:</strong> {{ receipt.createdAt }}</p>
      <p><strong>Cliente:</strong> {{ receipt.customer }}</p>
      <p><strong>Ciudad:</strong> {{ receipt.city }}</p>
      <p><strong>Direccion:</strong> {{ receipt.address }}</p>
      <p><strong>Envio:</strong> {{ receipt.shippingLabel }}</p>
      <p><strong>Items:</strong> {{ receipt.items }}</p>
      <p><strong>Subtotal:</strong> {{ formatMoney(receipt.subtotal) }}</p>
      <p><strong>Envio:</strong> {{ formatMoney(receipt.shipping) }}</p>
      <p class="receipt-total"><strong>Total:</strong> {{ formatMoney(receipt.total) }}</p>

      <div class="actions" style="margin-top: 0.7rem">
        <button type="button" @click="router.push('/store')">
          <AppIcon name="store" :size="15" />
          Continuar comprando
        </button>
      </div>
    </article>
  </section>
</template>
