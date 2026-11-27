<script setup lang="ts">
import Aside from './components/Aside.vue';
import Header from './components/Header.vue';

</script>

<template>
    <div class="layout df">
        <Aside />

        <div class="layout-body">
            <Header />

            <div class="body-content">
                <div class="container">
                    <router-view />
                </div>
            </div>
        </div>
    </div>
</template>