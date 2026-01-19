<template>
  <ion-page>
    <ion-content class="login-content">
      <div class="login-wrapper">
        <div class="fleet-logo-area">
          <div class="fleet-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h1>FLEET COMMAND</h1>
          <p class="subtitle">Secure Operational Access</p>
        </div>

        <div class="login-card">
          <form @submit.prevent="handleLogin" class="fleet-form">
            <div class="input-group">
              <label>OPERATOR ID</label>
              <input v-model="username" type="text" placeholder="ID-XXXX" required />
            </div>

            <div class="input-group">
              <label>ACCESS CODE</label>
              <input v-model="password" type="password" placeholder="••••••••" required />
            </div>

            <button type="submit" :disabled="loading" class="primary-btn">
              <span v-if="!loading">INITIALIZE LINK</span>
              <span v-else>VERIFYING CREDENTIALS...</span>
            </button>

            <div class="status-message" v-if="error">
              <span class="indicator error"></span> {{ error }}
            </div>
          </form>
        </div>

        <div class="meta-info">
          <span>SYS.VER 4.2.0</span>
          <span>SECURE CONNECTION</span>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonContent } from '@ionic/vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authService } from '../services/authService';

const router = useRouter();
const username = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');

const handleLogin = async () => {
  loading.value = true;
  error.value = '';
  
  try {
    await authService.login(username.value, password.value);
    // Calm transition delay
    setTimeout(() => {
      router.replace('/dashboard');
    }, 400); 
  } catch (err) {
    error.value = 'Identity verification failed.';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-content {
  --background: var(--c-navy-deep);
}

.login-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top center, var(--c-navy-mid) 0%, var(--c-navy-deep) 70%);
  padding: 24px;
}

.fleet-logo-area {
  text-align: center;
  margin-bottom: 40px;
  animation: slideDown 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.fleet-icon {
  color: var(--c-cyan);
  margin-bottom: 16px;
  display: inline-block;
  filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.3));
}

h1 {
  font-family: var(--font-heading);
  color: var(--c-text);
  font-size: 1.5rem;
  letter-spacing: 0.1em;
  margin-bottom: 8px;
  font-weight: 600;
}

.subtitle {
  color: var(--c-steel);
  font-size: 0.875rem;
  letter-spacing: 0.02em;
  margin: 0;
}

.login-card {
  width: 100%;
  max-width: 360px;
  background: rgba(19, 42, 94, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 32px;
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  animation: fadeUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.1s forwards;
  opacity: 0;
  transform: translateY(12px);
}

.input-group {
  margin-bottom: 24px;
}

.input-group label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--c-cyan);
  margin-bottom: 8px;
  letter-spacing: 0.05em;
  opacity: 0.8;
}

.input-group input {
  width: 100%;
  background: rgba(10, 27, 63, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 12px 16px;
  color: var(--c-text);
  font-family: var(--font-body);
  font-size: 1rem;
  transition: all 0.2s ease;
  outline: none;
}

.input-group input:focus {
  border-color: var(--c-cyan);
  background: rgba(10, 27, 63, 0.8);
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.1);
}

.primary-btn {
  width: 100%;
  background: var(--c-navy-light);
  color: #fff;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 8px;
}

.primary-btn:hover {
  background: #2546a3;
  transform: translateY(-1px);
}

.primary-btn:active {
  transform: translateY(0);
}

.primary-btn:disabled {
  background: var(--c-steel);
  cursor: not-allowed;
  opacity: 0.5;
}

.status-message {
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--ion-color-danger);
  background: rgba(244, 63, 94, 0.1);
  padding: 8px;
  border-radius: 6px;
}

.indicator {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.indicator.error {
  background: var(--ion-color-danger);
}

.meta-info {
  margin-top: 48px;
  display: flex;
  gap: 24px;
  color: var(--c-steel);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  opacity: 0.5;
  animation: fadeIn 1s ease 0.5s forwards;
  opacity: 0;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  to { opacity: 0.5; }
}
</style>
