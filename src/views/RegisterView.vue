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
    await authService.register(form)
    router.push('/dashboard')
  } catch (err) {
    error.value = err.response?.data?.message || 'No se pudo registrar. Intenta con otro email.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="register-container">
    <div class="register-card">
      <div class="register-header">
        <div class="register-logo-badge">VS</div>
        <h1 class="register-title">VueStyle</h1>
        <p class="register-subtitle">Crear una nueva cuenta</p>
      </div>

      <form @submit.prevent="submit" class="register-form">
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
              placeholder="•••••••••"
              minlength="6"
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
          <p class="helper-text">Mínimo 6 caracteres</p>
        </div>

        <!-- Error -->
        <p v-if="error" class="error-message">
          <AppIcon name="detail" :size="14" /> {{ error }}
        </p>

        <!-- Submit -->
        <button type="submit" class="register-btn" :disabled="loading">
          <AppIcon v-if="!loading" name="userPlus" :size="16" />
          {{ loading ? 'Registrando...' : 'Crear cuenta' }}
        </button>
      </form>

      <!-- Footer -->
      <div class="register-footer">
        <p>
          ¿Ya tienes cuenta?
          <router-link to="/login" class="footer-link">Inicia sesión</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #faf5ff 0%, #fdf2f8 100%);
  padding: 1rem;
}

.register-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(124, 58, 237, 0.12);
  padding: 2rem;
}

.register-header {
  text-align: center;
  margin-bottom: 2rem;
}

.register-logo-badge {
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

.register-title {
  margin: 0 0 0.3rem;
  font-size: 1.6rem;
  font-weight: 900;
  color: #1a1a1a;
}

.register-subtitle {
  margin: 0;
  font-size: 0.85rem;
  color: #666;
}

.register-form {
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

.helper-text {
  margin: 0;
  font-size: 0.72rem;
  color: #999;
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

.register-btn {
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

.register-btn:hover:not(:disabled) {
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
  transform: translateY(-2px);
}

.register-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.register-footer {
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

@media (max-width: 480px) {
  .register-card {
    padding: 1.5rem;
  }

  .register-title {
    font-size: 1.3rem;
  }
}
</style>
