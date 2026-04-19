<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/ui/AppIcon.vue'
import authService from '../services/authService'
import { validateEmail, validatePassword } from '../utils/validators'

const router = useRouter()
const form = reactive({
  email: '',
  password: ''
})
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

async function submit() {
  const emailError = validateEmail(form.email)
  if (emailError) {
    error.value = emailError
    return
  }

  const passError = validatePassword(form.password)
  if (passError) {
    error.value = passError
    return
  }

  error.value = ''
  loading.value = true
  try {
    await authService.login(form)
    router.push('/dashboard')
  } catch (err) {
    error.value = err.response?.data?.message || 'No se pudo iniciar sesión. Verifica tus datos.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <div class="login-logo-badge">VS</div>
        <h1 class="login-title">VueStyle</h1>
        <p class="login-subtitle">Inicia sesión en tu cuenta</p>
      </div>

      <form @submit.prevent="submit" class="login-form">
        <!-- Email -->
        <div class="form-group">
          <label for="email" class="form-label">
            <AppIcon name="mail" :size="16" /> Correo
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            class="form-input"
            placeholder="tu@email.com"
            required
            autofocus
          />
        </div>

        <!-- Password -->
        <div class="form-group">
          <label for="password" class="form-label">
            <AppIcon name="lock" :size="16" /> Contraseña
          </label>
          <div class="password-wrapper">
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              class="form-input"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              class="toggle-password"
              @click="showPassword = !showPassword"
            >
              <AppIcon :name="showPassword ? 'chart' : 'filter'" :size="16" />
            </button>
          </div>
        </div>

        <!-- Error -->
        <p v-if="error" class="error-message">
          <AppIcon name="detail" :size="14" /> {{ error }}
        </p>

        <!-- Submit -->
        <button type="submit" class="login-btn" :disabled="loading">
          <AppIcon v-if="!loading" name="login" :size="16" />
          {{ loading ? 'Ingresando...' : 'Iniciar sesión' }}
        </button>
      </form>

      <!-- Footer -->
      <div class="login-footer">
        <p>
          ¿No tienes cuenta?
          <router-link to="/register" class="footer-link">Regístrate aquí</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #faf5ff 0%, #fdf2f8 100%);
  padding: 1rem;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(124, 58, 237, 0.12);
  padding: 2rem;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-logo-badge {
  width: 56px;
  height: 56px;
  margin: 0 auto 1rem;
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  color: #fff;
  font-weight: 900;
  font-size: 1.4rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-title {
  margin: 0 0 0.3rem;
  font-size: 1.6rem;
  font-weight: 900;
  color: #1a1a1a;
}

.login-subtitle {
  margin: 0;
  font-size: 0.85rem;
  color: #666;
}

.login-form {
  display: grid;
  gap: 1.2rem;
  margin-bottom: 1.5rem;
}

.form-group {
  display: grid;
  gap: 0.5rem;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: #1a1a1a;
}

.form-input {
  padding: 0.7rem 0.9rem;
  border: 1.5px solid #e5e7eb;
  border-radius: 8px;
  font-size: 0.95rem;
  font-family: inherit;
  transition: border-color 0.18s, box-shadow 0.18s;
}

.form-input:focus {
  outline: none;
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.password-wrapper {
  position: relative;
  display: flex;
}

.password-wrapper .form-input {
  width: 100%;
}

.toggle-password {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #7c3aed;
  cursor: pointer;
  padding: 0.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s;
}

.toggle-password:hover {
  color: #ec4899;
}

.error-message {
  margin: 0;
  padding: 0.75rem 0.9rem;
  background: #fee2e2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  font-size: 0.82rem;
  color: #b91c1c;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.85rem;
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 800;
  font-size: 0.95rem;
  cursor: pointer;
  transition: box-shadow 0.18s, transform 0.18s;
}

.login-btn:hover:not(:disabled) {
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
  transform: translateY(-2px);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-footer {
  text-align: center;
  font-size: 0.82rem;
  color: #666;
}

.footer-link {
  color: #7c3aed;
  text-decoration: none;
  font-weight: 700;
  transition: color 0.18s;
}

.footer-link:hover {
  color: #ec4899;
  text-decoration: underline;
}

[data-theme='sobrio'] .login-container {
  background: linear-gradient(135deg, #12101e 0%, #1c1830 100%);
}

[data-theme='sobrio'] .login-card {
  background: #1f2937;
  border: 1px solid #374151;
  box-shadow: 0 16px 40px rgba(2, 6, 23, 0.55);
}

[data-theme='sobrio'] .login-title,
[data-theme='sobrio'] .form-label {
  color: #f3f4f6;
}

[data-theme='sobrio'] .login-subtitle,
[data-theme='sobrio'] .login-footer {
  color: #cbd5e1;
}

[data-theme='sobrio'] .form-input {
  background: #111827;
  border-color: #334155;
  color: #f9fafb;
}

[data-theme='sobrio'] .form-input::placeholder {
  color: #94a3b8;
}

[data-theme='sobrio'] .form-input:focus {
  border-color: #60a5fa;
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.25);
}

[data-theme='sobrio'] .toggle-password {
  color: #93c5fd;
}

[data-theme='sobrio'] .toggle-password:hover {
  color: #bfdbfe;
}

[data-theme='sobrio'] .error-message {
  background: #3f1d1d;
  border-color: #7f1d1d;
  color: #fecaca;
}

[data-theme='sobrio'] .footer-link {
  color: #93c5fd;
}

[data-theme='sobrio'] .footer-link:hover {
  color: #bfdbfe;
}

@media (max-width: 480px) {
  .login-card {
    padding: 1.5rem;
  }

  .login-title {
    font-size: 1.3rem;
  }
}
</style>
