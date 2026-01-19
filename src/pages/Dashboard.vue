<template>
  <ion-page>
    <ion-header class="fleet-header">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="light"></ion-menu-button>
        </ion-buttons>
        <ion-title>FLEET OVERVIEW</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="page-background ion-padding">
      <div class="dashboard-container">
        <!-- Status Ticker -->
        <div class="fleet-status-ticker">
          <span class="status-dot active"></span> SYSTEM OPERATIONAL
          <span class="divider">|</span>
          <span class="location">REGION: US-EAST-1</span>
        </div>

        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <div class="card-icon cyan">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                  <ion-card-subtitle>24H REQUESTS</ion-card-subtitle>
                  <ion-card-title>{{ metrics?.requests || '-' }}</ion-card-title>
                </ion-card-header>
              </ion-card>
            </ion-col>
             <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <div class="card-icon amber">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 9V14M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                  <ion-card-subtitle>ERROR RATE</ion-card-subtitle>
                  <ion-card-title :class="{'text-amber': true}">{{ metrics?.errorRate || '-' }}%</ion-card-title>
                </ion-card-header>
              </ion-card>
            </ion-col>
             <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <div class="card-icon blue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                  <ion-card-subtitle>AVG LATENCY</ion-card-subtitle>
                  <ion-card-title>{{ metrics?.latency || '-' }}ms</ion-card-title>
                </ion-card-header>
              </ion-card>
            </ion-col>
             <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <div class="card-icon green">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 4L12 14.01L9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                  <ion-card-subtitle>UPTIME</ion-card-subtitle>
                  <ion-card-title class="text-green">{{ metrics?.uptime || '-' }}%</ion-card-title>
                </ion-card-header>
              </ion-card>
            </ion-col>
          </ion-row>

          <ion-row>
            <ion-col size="12">
              <ion-card class="chart-card">
                <ion-card-header>
                  <ion-card-title>TRAFFIC VOLUME</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <div class="chart-container">
                     <p v-if="!chartData" class="ion-text-center text-muted">Awaiting Telemetry...</p>
                     <Bar v-else :data="chartData" :options="chartOptions" />
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent } from '@ionic/vue';
import { onMounted, ref } from 'vue';
import { monitoringService } from '../services/monitoringService';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const metrics = ref(null);
const chartData = ref(null);

// Cyber-Navy Chart Config
const chartOptions = { 
  responsive: true, 
  maintainAspectRatio: false,
  scales: {
    x: {
      grid: { color: 'rgba(148, 163, 184, 0.05)' },
      ticks: { color: '#94A3B8', font: { family: 'IBM Plex Mono', size: 10 } }
    },
    y: {
      grid: { color: 'rgba(148, 163, 184, 0.05)' },
      ticks: { color: '#94A3B8', font: { family: 'IBM Plex Mono', size: 10 } }
    }
  },
  plugins: {
    legend: { 
      labels: { 
        color: '#F8FAFC', 
        font: { family: 'Manrope', size: 12 },
        boxWidth: 12,
        usePointStyle: true
      } 
    },
    tooltip: {
      backgroundColor: 'rgba(19, 42, 94, 0.9)',
      titleFont: { family: 'Sora' },
      bodyFont: { family: 'IBM Plex Mono' },
      padding: 12,
      cornerRadius: 8,
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1
    }
  }
};

onMounted(async () => {
  try {
    const data = await monitoringService.getMetrics();
    if (data) {
      metrics.value = data.summary;
      chartData.value = {
        labels: data.chart.labels,
        datasets: [{ 
          label: 'Requests/Min', 
          data: data.chart.values, 
          backgroundColor: '#38BDF8',
          hoverBackgroundColor: '#0EA5E9',
          borderRadius: 4,
          barPercentage: 0.6
        }]
      };
    } else {
       metrics.value = { requests: '0', errorRate: '0.0', latency: '0', uptime: '0.0' };
    }
  } catch (e) {
    console.error("Dashboard load failed", e);
  }
});
</script>

<style scoped>
.fleet-header {
  box-shadow: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.fleet-header ion-toolbar {
  --background: var(--c-navy-deep);
  --color: var(--c-text);
}

.fleet-header ion-title {
  font-family: var(--font-heading);
  font-size: 1.1rem;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.dashboard-container {
  max-width: 1400px;
  margin: 0 auto;
}

.fleet-status-ticker {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--c-steel);
  padding: 0 8px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0.8;
}

.status-dot {
  width: 6px;
  height: 6px;
  background: var(--c-steel);
  border-radius: 50%;
}

.status-dot.active {
  background: var(--c-green);
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.4);
}

.divider {
  color: rgba(255,255,255,0.1);
}

/* Stat Cards */
.stat-card {
  background: var(--c-navy-mid);
  border: 1px solid rgba(255, 255, 255, 0.03);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
  margin: 0 0 16px;
}

.stat-card ion-card-header {
  padding: 24px;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  color: white;
}

.card-icon.cyan { background: rgba(56, 189, 248, 0.1); color: var(--c-cyan); }
.card-icon.amber { background: rgba(251, 191, 36, 0.1); color: var(--c-amber); }
.card-icon.blue { background: rgba(30, 58, 138, 0.3); color: #818CF8; }
.card-icon.green { background: rgba(52, 211, 153, 0.1); color: var(--c-green); }

.stat-card ion-card-subtitle {
  color: var(--c-steel);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.stat-card ion-card-title {
  font-family: var(--font-heading);
  font-size: 1.75rem;
  color: var(--c-text);
  font-weight: 600;
}

.text-amber { color: var(--c-amber); }
.text-green { color: var(--c-green); }
.text-muted { color: var(--c-steel); font-family: var(--font-mono); font-size: 0.9rem; }

/* Chart Card */
.chart-card {
  background: var(--c-navy-mid);
  border: 1px solid rgba(255, 255, 255, 0.03);
  margin-top: 8px;
}

.chart-card ion-card-title {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--c-steel);
  letter-spacing: 0.05em;
}

.chart-container {
  height: 350px;
  position: relative;
  padding: 8px;
}
</style>
