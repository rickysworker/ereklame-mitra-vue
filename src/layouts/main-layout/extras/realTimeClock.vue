<template>
    <!-- selalu terlihat saat scroll -->
    <div
      class="position-fixed start-0 bottom-0 ms-4 mb-4 p-3 rounded-3 shadow-sm border blur-box z-3"
      style="min-width: 220px;"
    >
      <div class="text-muted small">{{ label }}</div>
      <div class="fw-semibold fs-4 font-mono text-dark">{{ fmtTime }}</div>
      <div class="text-muted" style="font-size:.72rem;">
        {{ fmtDate }} · {{ tzShort }}
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
  
  const props = withDefaults(defineProps<{
    serverNowMs?: number
    timeZone?: string
    label?: string
  }>(), {
    timeZone: 'Asia/Jakarta',
    label: 'Estimasi Waktu Server'
  })
  
  const baseServerMs = ref<number>(props.serverNowMs ?? Date.now())
  let startPerf = performance.now()
  const tickMs = ref(0)
  let t: number | undefined
  
  onMounted(() => {
    watch(() => props.serverNowMs, (v) => {
      if (typeof v === 'number') {
        baseServerMs.value = v
        startPerf = performance.now()
        tickMs.value = 0
      }
    })
  
    t = window.setInterval(() => {
      tickMs.value = performance.now() - startPerf
    }, 1000)
  })
  
  onBeforeUnmount(() => t && clearInterval(t))
  
  const nowDate = computed(() => new Date(baseServerMs.value + tickMs.value))
  
  const fmtTime = computed(() =>
    new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false, timeZone: props.timeZone
    }).format(nowDate.value)
  )
  
  const fmtDate = computed(() =>
    new Intl.DateTimeFormat('id-ID', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
      timeZone: props.timeZone
    }).format(nowDate.value)
  )
  
  const tzShort = computed(() => {
    if (props.timeZone === 'Asia/Jakarta') return 'WIB'
    if (props.timeZone === 'Asia/Makassar') return 'WITA'
    if (props.timeZone === 'Asia/Jayapura') return 'WIT'
    if (props.timeZone === 'UTC') return 'UTC'
    return props.timeZone
  })
  </script>
  
  <style scoped>
  .font-mono { font-variant-numeric: tabular-nums; }
  
  /* Glass/blur card */
  .blur-box{
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px); /* Safari */
    background: rgba(255,255,255,0.16);
    border: 1px solid rgba(255,255,255,0.28);
  }
  
  /* Optional: kurangi transparansi jika user prefer less transparency */
  @media (prefers-reduced-transparency: reduce) {
    .blur-box {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: rgba(255,255,255,0.9);
    }
  }
  </style>