<template>
  <ion-app>
    <ion-split-pane content-id="main-content" when="md">
      <ion-menu content-id="main-content" type="overlay" v-if="isAuthenticated">
        <ion-header>
          <ion-toolbar>
            <ion-title>Menu</ion-title>
          </ion-toolbar>
        </ion-header>
        <ion-content>
          <ion-list>
            <ion-menu-toggle auto-hide="false" v-for="p in pages" :key="p.url">
              <ion-item :router-link="p.url" router-direction="root" lines="none" detail="false">
                <ion-icon slot="start" :icon="p.icon"></ion-icon>
                <ion-label>{{ p.title }}</ion-label>
              </ion-item>
            </ion-menu-toggle>
            
             <ion-item button @click="handleLogout" lines="none">
                <ion-icon slot="start" :icon="logOut"></ion-icon>
                <ion-label>Logout</ion-label>
              </ion-item>
          </ion-list>
        </ion-content>
      </ion-menu>

      <ion-router-outlet id="main-content"></ion-router-outlet>
    </ion-split-pane>
  </ion-app>
</template>

<script setup>
import { IonApp, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonMenu, IonMenuToggle, IonRouterOutlet, IonSplitPane, IonTitle, IonToolbar } from '@ionic/vue';
import { gridOutline, listOutline, documentTextOutline, pulseOutline, logOut } from 'ionicons/icons';
import { authService } from './services/authService';
import { useRouter } from 'vue-router';

const router = useRouter();
const isAuthenticated = authService.isAuthenticated;

const pages = [
  { title: 'Dashboard', url: '/dashboard', icon: gridOutline },
  { title: 'Logs', url: '/logs', icon: listOutline },
  { title: 'Docs', url: '/docs', icon: documentTextOutline },
  { title: 'Health', url: '/health', icon: pulseOutline },
];

const handleLogout = () => {
  authService.logout();
  router.replace('/login');
};
</script>
