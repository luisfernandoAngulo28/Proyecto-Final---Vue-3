const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEmail(email) {
  if (!email || !email.trim()) return 'El correo es obligatorio.'
  if (!EMAIL_REGEX.test(email.trim())) return 'Ingresa un correo valido.'
  return ''
}

export function validatePassword(password) {
  if (!password) return 'La contraseña es obligatoria.'
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.'
  return ''
}

export function validatePasswordForRegister(password) {
  const baseError = validatePassword(password)
  if (baseError) return baseError

  if (!/[A-Z]/.test(password)) return 'La contraseña debe incluir al menos una letra mayúscula.'
  if (!/[0-9]/.test(password)) return 'La contraseña debe incluir al menos un número.'

  return ''
}

export function validatePasswordConfirmation(password, confirmPassword) {
  if (!confirmPassword) return 'Debes confirmar la contraseña.'
  if (password !== confirmPassword) return 'Las contraseñas no coinciden.'
  return ''
}

export function validateCategoryName(name) {
  if (!name || !name.trim()) return 'El nombre de la categoria es obligatorio.'
  if (name.trim().length < 3) return 'La categoria debe tener minimo 3 caracteres.'
  return ''
}

export function validateProduct(payload) {
  if (!payload.name || !payload.name.trim()) return 'El nombre del producto es obligatorio.'
  if (payload.name.trim().length < 3) return 'El nombre del producto debe tener minimo 3 caracteres.'

  const price = Number(payload.price)
  if (Number.isNaN(price)) return 'El precio debe ser numerico.'
  if (price <= 0) return 'El precio debe ser mayor que 0.'

  if (!payload.categoryId) return 'Selecciona una categoria.'

  return ''
}
