<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="header-toolbar">
        <ion-buttons slot="start">
          <ion-menu-button color="light"></ion-menu-button>
        </ion-buttons>
        <ion-title class="header-title">
          <span class="title-highlight">SYSTEM</span> // DOCS
        </ion-title>
        <ion-buttons slot="end">
           <div class="status-indicator">
             <span class="status-dot"></span>
             <span class="status-text">ONLINE</span>
           </div>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    
    <ion-content :fullscreen="true" class="page-background">
      <div class="docs-container">
        <div class="terminal-bar">
          <div class="terminal-dots">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
          </div>
          <div class="terminal-title">api_reference_manual.pdf</div>
        </div>
        <div class="iframe-wrapper">
          <iframe :src="docsUrl" class="docs-frame" title="Swagger UI"></iframe>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton } from '@ionic/vue';
const docsUrl = (import.meta.env.VITE_API_URL) + '/docs';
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

/* Status Indicator */
.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-right: 16px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--c-green);
  opacity: 0.8;
}

.status-dot {
  width: 6px;
  height: 6px;
  background-color: var(--c-green);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--c-green);
  animation: pulse 3s infinite;
}

@keyframes pulse {
  0% { opacity: 0.5; }
  50% { opacity: 1; }
  100% { opacity: 0.5; }
}

/* Docs Container */
.docs-container {
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.terminal-bar {
  background: var(--c-navy-mid);
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: none;
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  justify-content: space-between;
}

.terminal-dots {
  display: flex;
  gap: 8px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  opacity: 0.6;
}

.dot.red { background-color: #F43F5E; }
.dot.yellow { background-color: var(--c-amber); }
.dot.green { background-color: var(--c-green); }

.terminal-title {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--c-steel);
}

.iframe-wrapper {
  flex: 1;
  background: #fff; /* Swagger UI is usually light, so we keep this white or light */
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: var(--shadow-soft);
}

.docs-frame {
  width: 100%;
  height: 100%;
  border: none;
}
</style>
