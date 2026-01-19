<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="header-toolbar">
        <ion-buttons slot="start">
          <ion-menu-button color="light"></ion-menu-button>
        </ion-buttons>
        <ion-title class="header-title">
          <span class="title-highlight">SYSTEM</span> // LOGS
        </ion-title>
        <ion-buttons slot="end">
          <ion-button @click="showFilters = !showFilters" class="filter-btn">
            <ion-icon slot="icon-only" :icon="filterOutline" :color="showFilters ? 'primary' : 'medium'"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
      
      <div v-if="showFilters" class="filter-panel">
         <ion-grid>
           <ion-row>
             <ion-col>
                <div class="select-wrapper">
                  <ion-select v-model="filters.status" placeholder="STATUS_CODE" interface="popover">
                    <ion-select-option value="">ALL STATUS</ion-select-option>
                    <ion-select-option value="200">200 OK</ion-select-option>
                    <ion-select-option value="400">4xx CLIENT ERR</ion-select-option>
                    <ion-select-option value="500">5xx SERVER ERR</ion-select-option>
                  </ion-select>
                </div>
             </ion-col>
             <ion-col size="auto">
               <ion-button class="apply-btn" @click="fetchLogs(true)">
                 RUN_QUERY
               </ion-button>
             </ion-col>
           </ion-row>
         </ion-grid>
      </div>
    </ion-header>
    
    <ion-content class="page-background">
      <div class="logs-container">
        <ion-list class="log-list">
          <ion-item v-for="(log, index) in logs" :key="index" class="log-item" lines="none">
            <div class="log-content">
              <div class="log-header">
                <span class="log-time">{{ log.timestamp }}</span>
                <span class="log-method" :class="log.method.toLowerCase()">{{ log.method }}</span>
              </div>
              <div class="log-endpoint">{{ log.endpoint }}</div>
            </div>
            <div slot="end" class="log-status">
               <span class="status-code" :class="getStatusClass(log.status)">{{ log.status }}</span>
            </div>
          </ion-item>
          
          <div v-if="logs.length === 0" class="empty-state">
            <p>NO_DATA_STREAM</p>
          </div>
        </ion-list>
        
        <ion-infinite-scroll @ionInfinite="loadMore">
          <ion-infinite-scroll-content loading-spinner="crescent"></ion-infinite-scroll-content>
        </ion-infinite-scroll>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonList, IonItem, IonButton, IonIcon, IonGrid, IonRow, IonCol, IonSelect, IonSelectOption, IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/vue';
import { filterOutline } from 'ionicons/icons';
import { ref, reactive, onMounted } from 'vue';
import { logService } from '../services/logService';

const logs = ref([]);
const showFilters = ref(false);
const filters = reactive({ status: '', endpoint: '' });
const page = ref(1);

const fetchLogs = async (reset = true) => {
  if (reset) {
    logs.value = [];
    page.value = 1;
  }
  
  try {
    const data = await logService.getLogs({ ...filters, page: page.value });
    if (data && data.items) {
      logs.value = [...logs.value, ...data.items];
    }
  } catch (e) {
    console.error(e);
  }
};

const loadMore = async (ev) => {
  page.value++;
  await fetchLogs(false);
  ev.target.complete();
};

const getStatusClass = (status) => {
  const s = parseInt(status);
  if (s >= 500) return 'status-500';
  if (s >= 400) return 'status-400';
  return 'status-200';
};

onMounted(() => {
  fetchLogs();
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

/* Filter Panel */
.filter-panel {
  background: var(--c-navy-mid);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 8px;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.select-wrapper {
  background: rgba(10, 27, 63, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 0 8px;
}

ion-select {
  --placeholder-color: var(--c-steel);
  color: var(--c-text);
  font-family: var(--font-mono);
  font-size: 13px;
}

.apply-btn {
  --background: var(--c-cyan);
  --color: var(--c-navy-deep);
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: 12px;
  margin: 0;
  height: 42px;
}

/* Logs List */
.logs-container {
  padding: 16px;
}

.log-list {
  background: transparent;
  padding: 0;
}

.log-item {
  --background: rgba(19, 42, 94, 0.3);
  --padding-start: 16px;
  --inner-padding-end: 16px;
  margin-bottom: 8px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.03);
  transition: transform 0.2s ease, background 0.2s ease;
}

.log-item:hover {
  --background: rgba(19, 42, 94, 0.6);
  transform: translateX(2px);
}

.log-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 12px 0;
}

.log-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
}

.log-time {
  color: var(--c-steel);
  opacity: 0.7;
}

.log-method {
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
}

.log-method.get { color: var(--c-cyan); background: rgba(56, 189, 248, 0.1); }
.log-method.post { color: var(--c-green); background: rgba(52, 211, 153, 0.1); }
.log-method.put { color: var(--c-amber); background: rgba(251, 191, 36, 0.1); }
.log-method.delete { color: #F43F5E; background: rgba(244, 63, 94, 0.1); }

.log-endpoint {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--c-text);
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.status-code {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  min-width: 40px;
  text-align: center;
  display: inline-block;
}

.status-200 { color: var(--c-green); border: 1px solid rgba(52, 211, 153, 0.2); background: rgba(52, 211, 153, 0.05); }
.status-400 { color: var(--c-amber); border: 1px solid rgba(251, 191, 36, 0.2); background: rgba(251, 191, 36, 0.05); }
.status-500 { color: #F43F5E; border: 1px solid rgba(244, 63, 94, 0.2); background: rgba(244, 63, 94, 0.05); }

.empty-state {
  text-align: center;
  padding: 40px;
  color: var(--c-steel);
  font-family: var(--font-mono);
  opacity: 0.5;
}
</style>
