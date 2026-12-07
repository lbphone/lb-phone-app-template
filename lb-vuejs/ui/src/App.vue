<template>
    <AppProvider>
        <div v-if="hasKit" ref="guide" class="guide"></div>

        <div v-else class="dev-notice">
            <div class="dev-notice-title">App Guide</div>
            <p>The guide is drawn with LB Phone’s own components, which the phone provides at runtime.</p>
            <p>Open this app inside LB Phone to use it.</p>
        </div>
    </AppProvider>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import AppProvider from './AppProvider.vue';
import { startGuide } from './guide.js';

const hasKit = !!window.LBKit;
const guide = ref(null);

onMounted(() => {
    if (hasKit) startGuide(guide.value);
});
</script>
