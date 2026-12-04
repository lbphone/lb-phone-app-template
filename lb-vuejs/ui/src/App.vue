<template>
    <AppProvider>
        <div v-if="hasKit" id="garage" ref="garage" class="demo"></div>

        <div v-else class="dev-notice">
            <div class="demo-title">Garage</div>
            <p>The LB Phone UI kit is provided by the phone at runtime.</p>
            <p>Launch this app inside LB Phone to preview the components.</p>
        </div>
    </AppProvider>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import AppProvider from './AppProvider.vue';
import { startGarage } from './garage.js';

const hasKit = !!window.LBKit;
const garage = ref(null);

onMounted(() => {
    if (hasKit) startGarage(garage.value);
});
</script>
