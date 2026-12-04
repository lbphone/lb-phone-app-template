import { createApp } from 'vue';
import App from './App.vue';

import './colors.css';
import './index.css';

const devMode = !window.invokeNative;
const mount = () => createApp(App).mount('#app');
const whenKitIsReady = (run) => (window.LBKit ? run() : setTimeout(() => whenKitIsReady(run), 25));

if (devMode) {
    mount();
} else if (window.name === '') {
    window.addEventListener('message', (event) => {
        if (event.data === 'componentsLoaded') whenKitIsReady(mount);
    });
}
