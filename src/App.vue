<template>
  <template v-if="route.meta.layout === 'blank'">
    <RouterView />
  </template>
  <AppLayout v-else />
</template>

<script setup lang="ts">
import { onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import * as M from '@materializecss/materialize'
import { useTheme } from '@/composables/useTheme'
import AppLayout from '@/components/layout/AppLayout.vue'

const route = useRoute()
const { init } = useTheme()

function initMaterialize() {
  nextTick(() => {
    M.AutoInit()
  })
}

onMounted(() => {
  init()
  initMaterialize()
})

// Re-init Materialize JS components after each route change so dropdowns,
// modals, selects, tooltips, etc. on the newly rendered view get wired up.
watch(
  () => route.fullPath,
  () => initMaterialize()
)
</script>
