<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="header-toolbar">
        <ion-buttons slot="start">
          <ion-menu-button color="light"></ion-menu-button>
        </ion-buttons>
        <ion-title class="header-title">
          <span class="title-highlight">SYSTEM</span> // HEALTH
        </ion-title>
        <ion-buttons slot="end">
          <div class="header-status">DIAGNOSTICS_MODE</div>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="page-background">
      <div class="health-container">
        
        <div class="diagnostic-card">
          <div class="diagnostic-header">
            <span class="label">CORE_INTEGRITY</span>
            <span class="value-mono">{{ lastChecked }}</span>
          </div>
          
          <div class="core-visual">
            <div class="pulse-ring ring-1" :class="statusClass"></div>
            <div class="pulse-ring ring-2" :class="statusClass"></div>
            <div class="core-center" :class="statusClass">
              <ion-icon :icon="statusIcon" class="core-icon"></ion-icon>
            </div>
          </div>
          
          <div class="status-display">
            <h2 class="status-text" :class="statusClass">{{ status.toUpperCase() }}</h2>
            <p class="status-sub">OPERATIONAL METRICS WITHIN TOLERANCE</p>
          </div>
          
          <div class="actions">
             <ion-button class="scan-btn" @click="checkHealth" :disabled="scanning">
               <span v-if="!scanning">INITIATE_SCAN</span>
               <span v-else>SCANNING...</span>
             </ion-button>
          </div>
        </div>

        <div class="metrics-grid">
           <div class="metric-item">
             <span class="metric-label">LATENCY</span>
             <span class="metric-value">12ms</span>
           </div>
           <div class="metric-item">
             <span class="metric-label">UPTIME</span>
             <span class="metric-value">99.9%</span>
           </div>
           <div class="metric-item">
             <span class="metric-label">LOAD</span>
             <span class="metric-value">42%</span>
           </div>
        </div>

      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonIcon, IonButton } from '@ionic/vue';
import { checkmarkCircle, alertCircle, helpCircle, pulseOutline } from 'ionicons/icons';
import { ref, onMounted, computed } from 'vue';
import { monitoringService } from '../services/monitoringService';

const status = ref('Unknown');
const lastChecked = ref('-');
const scanning = ref(false);

const checkHealth = async () => {
  scanning.value = true;
  // Simulate scan delay for effect
  await new Promise(r => setTimeout(r, 800));
  
  try {
    const data = await monitoringService.getHealth();
    status.value = (data && data.status) ? data.status : 'Unknown';
    lastChecked.value = new Date().toLocaleTimeString();
  } catch (e) {
    status.value = 'Offline';
    lastChecked.value = new Date().toLocaleTimeString();
  } finally {
    scanning.value = false;
  }
};

const statusIcon = computed(() => {
  const s = status.value?.toLowerCase();
  if (s === 'healthy' || s === 'ok') return checkmarkCircle;
  if (s === 'offline') return alertCircle;
  return helpCircle;
});

const statusClass = computed(() => {
  const s = status.value?.toLowerCase();
  if (s === 'healthy' || s === 'ok') return 'status-ok';
  if (s === 'offline') return 'status-err';
  return 'status-unknown';
});

onMounted(() => {
  checkHealth();
});
</script>

<style scoped>
/* Header & Layout */
.header-toolbar {
  --background: rgba(10, 27, 63, 0.85);
  --border-style: none;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.header-title {
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: -0.01em;
  font-size: 18px;
  color: var(--c-text);
}

.title-highlight {
  color: var(--c-cyan);
}

.header-status {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--c-steel);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 8px;
  border-radius: 4px;
  margin-right: 8px;
}

/* Health Container */
.health-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  padding: 24px;
  gap: 32px;
}

/* Diagnostic Card */
.diagnostic-card {
  background: var(--c-navy-mid);
  border-radius: 24px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.diagnostic-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 4px;
  background: linear-gradient(90deg, transparent, var(--c-cyan), transparent);
  opacity: 0.5;
}

.diagnostic-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 32px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--c-steel);
}

/* Core Visual */
.core-visual {
  position: relative;
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.core-center {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  font-size: 40px;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.pulse-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid currentColor;
  opacity: 0;
}

.ring-1 {
  width: 100%; height: 100%;
  animation: pulseRing 3s infinite;
}

.ring-2 {
  width: 100%; height: 100%;
  animation: pulseRing 3s infinite 1s;
}

@keyframes pulseRing {
  0% { transform: scale(0.8); opacity: 0.5; border-width: 2px; }
  100% { transform: scale(1.5); opacity: 0; border-width: 0px; }
}

/* Status Colors */
.status-ok { color: var(--c-green); }
.status-ok .core-center { background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.3); box-shadow: 0 0 30px rgba(52, 211, 153, 0.2); }
.status-ok.pulse-ring { border-color: var(--c-green); }

.status-err { color: #F43F5E; }
.status-err .core-center { background: rgba(244, 63, 94, 0.1); border: 1px solid rgba(244, 63, 94, 0.3); box-shadow: 0 0 30px rgba(244, 63, 94, 0.2); }
.status-err.pulse-ring { border-color: #F43F5E; }

.status-unknown { color: var(--c-steel); }
.status-unknown .core-center { background: rgba(148, 163, 184, 0.1); border: 1px solid rgba(148, 163, 184, 0.3); }

/* Status Text */
.status-display {
  text-align: center;
  margin-bottom: 32px;
}

.status-text {
  font-size: 24px;
  letter-spacing: 0.05em;
  margin-bottom: 4px;
}

.status-sub {
  font-size: 12px;
  color: var(--c-steel);
  font-family: var(--font-mono);
}

/* Actions */
.scan-btn {
  --background: transparent;
  --border-color: var(--c-cyan);
  --border-width: 1px;
  --border-style: solid;
  --color: var(--c-cyan);
  --background-hover: rgba(56, 189, 248, 0.1);
  width: 100%;
  font-family: var(--font-mono);
  letter-spacing: 0.05em;
}

/* Metrics Grid */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: 100%;
  max-width: 400px;
}

.metric-item {
  background: rgba(19, 42, 94, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.metric-label {
  font-size: 10px;
  font-family: var(--font-mono);
  color: var(--c-steel);
}

.metric-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--c-text);
  font-family: var(--font-heading);
}
</style>
