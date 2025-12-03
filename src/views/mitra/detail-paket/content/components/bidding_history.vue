<template>
    <!-- Backdrop -->
    <div
      v-if="modelValue"
      class="modal-backdrop-custom"
      @click.self="close"
    >
      <!-- Modal box -->
      <div class="modal-custom">
        <!-- HEADER -->
        <div class="modal-header-custom">
          <div class="header-left">
            <div class="header-icon">
              <i class="bi bi-graph-up-arrow"></i>
            </div>
            <div class="header-text">
              <h5 class="title">Riwayat Bidding</h5>
              <p class="subtitle">
                Lihat pergerakan penawaran yang masuk secara real-time.
              </p>
            </div>
          </div>
  
          <div class="header-right">
            <span v-if="dataHistory && dataHistory.length" class="badge-count">
              {{ dataHistory.length }} x bid
            </span>
            <button
              type="button"
              class="btn-close-custom"
              @click="close"
              aria-label="Tutup"
            >
              ✕
            </button>
          </div>
        </div>
  
        <!-- BODY -->
        <div class="modal-body-custom">
          <!-- Loading state -->
          <div v-if="loading" class="state state-loading">
            <div class="spinner"></div>
            <p>Memuat riwayat bidding...</p>
          </div>
  
          <!-- Content state -->
          <template v-else-if="dataHistory && dataHistory.length">
            <!-- Summary info -->
            <div class="summary-bar">
              <div class="summary-item">
                <span class="label">Total Bid</span>
                <span class="value">{{ dataHistory.length }} kali</span>
              </div>
              <div class="divider"></div>
              <div class="summary-item">
                <span class="label">Bid Terakhir</span>
                <span class="value">
                  {{ formatCurrency(dataHistory[0].bid_amount) }}
                </span>
              </div>
            </div>
  
            <!-- Table -->
            <div class="table-wrapper">
              <table class="table table-sm align-middle mb-0 history-table">
                <thead>
                  <tr>
                    <th class="col-index">#</th>
                    <th class="text-end col-amount">Nominal</th>
                    <th class="text-end col-time">Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(bid, index) in dataHistory"
                    :key="bid.id || index"
                  >
                    <td class="col-index">
                      {{ index + 1 }}
                    </td>
                    <td class="text-end col-amount">
                      {{ formatCurrency(bid.bid_amount) }}
                    </td>
                    <td class="text-end col-time">
                      {{ formatTime(bid.created_at || bid.time) }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </template>
  
          <!-- Empty state -->
          <div v-else class="state state-empty">
            <div class="empty-icon">📭</div>
            <p class="empty-title">Belum ada riwayat bidding</p>
            <p class="empty-text">
              Saat Anda atau peserta lain mulai melakukan bid,
              riwayatnya akan muncul di sini.
            </p>
          </div>
        </div>
  
        <!-- FOOTER -->
        <div class="modal-footer-custom">
          <button
            type="button"
            class="btn btn-sm btn-outline-secondary btn-full"
            @click="close"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </template>
  
  
  <script setup lang="ts">
  import { ref, watch } from "vue";
  import ApiService from "@/core/services/ApiService";
  
  // --- props & emits ---
  const props = defineProps<{
    modelValue: boolean;
    // ID / kode bidding, bisa string atau number
    bids: string | number;
  }>();
  
  const emit = defineEmits<{
    (e: "update:modelValue", value: boolean): void;
  }>();
  
  // --- state ---
  const dataHistory = ref<any[]>([]);
  const loading = ref(false);
  
  // --- actions ---
  const close = () => {
    emit("update:modelValue", false);
  };
  
  const getHistoryBiding = async () => {
    if (!props.bids) return;
    loading.value = true;
  
    try {
      const resp = await ApiService.post(
        `/mitra/live-bidding/session/${props.bids}/my-history`,
        {}
      );
  
      if (resp.status === 200 && resp.data?.success !== false) {
        dataHistory.value = resp.data.data.bid_history ?? [];
        console.log(dataHistory.value)
      } else {
        dataHistory.value = [];
      }
    } catch (error) {
      console.error("Error getHistoryBiding:", error);
      dataHistory.value = [];
    } finally {
      loading.value = false;
    }
  };
  
  // modal dibuka → load data
  watch(
    () => props.modelValue,
    (val) => {
      if (val) {
        getHistoryBiding();
      }
    }
  );
  
  // ID bidding berubah saat modal kebuka → reload
  watch(
    () => props.bids,
    () => {
      if (props.modelValue) {
        getHistoryBiding();
      }
    }
  );
  
  // --- helpers ---
  const formatCurrency = (val: number | null | undefined) => {
    if (val == null) return "-";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };
  
  const formatTime = (val: string | null | undefined) => {
    if (!val) return "-";
    const date = new Date(val);
    if (Number.isNaN(date.getTime())) return val;
    return date.toLocaleString("id-ID");
  };
  </script>
  
  <style scoped>
  /* Backdrop */
  .modal-backdrop-custom {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.55);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
  }
  
  /* Modal container */
  .modal-custom {
    background: #ffffff;
    border-radius: 0.9rem;
    max-width: 640px;
    width: calc(100% - 2rem);
    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.45);
    overflow: hidden;
    animation: modalFadeIn 0.18s ease-out;
  }
  
  /* Header */
  .modal-header-custom {
    padding: 0.9rem 1.25rem;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 0;
  }
  
  .header-icon {
    width: 38px;
    height: 38px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #2563eb, #0ea5e9);
    color: #ffffff;
    font-size: 1.1rem;
    flex-shrink: 0;
  }
  
  .header-text .title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #111827;
  }
  
  .header-text .subtitle {
    margin: 0;
    margin-top: 2px;
    font-size: 0.78rem;
    color: #6b7280;
  }
  
  .header-right {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .badge-count {
    font-size: 0.7rem;
    padding: 0.25rem 0.55rem;
    border-radius: 999px;
    background: rgba(37, 99, 235, 0.08);
    color: #1d4ed8;
    font-weight: 600;
  }
  
  .btn-close-custom {
    border: none;
    background: transparent;
    font-size: 0.9rem;
    width: 28px;
    height: 28px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #6b7280;
    transition: all 0.15s ease;
  }
  
  .btn-close-custom:hover {
    background: #f3f4f6;
    color: #111827;
  }
  
  /* Body */
  .modal-body-custom {
    padding: 0.75rem 1.25rem 0.9rem;
    max-height: 60vh;
    overflow-y: auto;
    font-size: 0.875rem;
  }
  
  /* Summary bar */
  .summary-bar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0.75rem;
    margin-bottom: 0.5rem;
    border-radius: 0.6rem;
    background: #f9fafb;
    border: 1px solid #e5e7eb;
  }
  
  .summary-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  
  .summary-item .label {
    font-size: 0.7rem;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  
  .summary-item .value {
    font-size: 0.83rem;
    font-weight: 600;
    color: #111827;
  }
  
  .summary-bar .divider {
    width: 1px;
    height: 28px;
    background: #e5e7eb;
    flex-shrink: 0;
  }
  
  /* Table */
  .table-wrapper {
    max-height: 40vh;
    overflow: auto;
    margin-top: 0.1rem;
  }
  
  .history-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 0.8rem;
  }
  
  .history-table thead th {
    position: sticky;
    top: 0;
    background: #f9fafb;
    z-index: 1;
    font-weight: 600;
    color: #6b7280;
    border-bottom: 1px solid #e5e7eb !important;
  }
  
  .history-table tbody tr:nth-child(odd) {
    background: #ffffff;
  }
  
  .history-table tbody tr:nth-child(even) {
    background: #f9fafb;
  }
  
  .history-table tbody tr:hover {
    background: #e5f0ff;
  }
  
  .history-table th,
  .history-table td {
    padding: 0.45rem 0.5rem;
    vertical-align: middle;
  }
  
  .col-index {
    width: 40px;
    text-align: center;
  }
  
  .col-amount {
    width: 35%;
  }
  
  .col-time {
    width: 35%;
    font-size: 0.78rem;
    white-space: nowrap;
  }
  
  /* States */
  .state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1.2rem 0.5rem;
    text-align: center;
    gap: 0.4rem;
  }
  
  /* loading */
  .state-loading p {
    margin: 0;
    margin-top: 0.4rem;
    color: #6b7280;
    font-size: 0.82rem;
  }
  
  .spinner {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 2px solid #d1d5db;
    border-top-color: #2563eb;
    animation: spin 0.6s linear infinite;
  }
  
  /* empty */
  .state-empty .empty-icon {
    font-size: 1.8rem;
    margin-bottom: 0.25rem;
  }
  
  .state-empty .empty-title {
    margin: 0;
    font-weight: 600;
    color: #111827;
  }
  
  .state-empty .empty-text {
    margin: 0;
    font-size: 0.8rem;
    color: #6b7280;
    max-width: 260px;
  }
  
  /* Footer */
  .modal-footer-custom {
    padding: 0.6rem 1.25rem 0.8rem;
    border-top: 1px solid #e5e7eb;
    display: flex;
    justify-content: flex-end;
  }
  
  .btn-full {
    min-width: 90px;
  }
  
  /* Animations */
  @keyframes modalFadeIn {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  
  /* Mobile tweaks */
  @media (max-width: 480px) {
    .modal-custom {
      border-radius: 0.75rem;
    }
  
    .modal-header-custom {
      padding: 0.75rem 0.9rem;
    }
  
    .modal-body-custom {
      padding: 0.7rem 0.9rem 0.8rem;
    }
  
    .summary-bar {
      flex-direction: column;
      align-items: flex-start;
    }
  
    .summary-bar .divider {
      display: none;
    }
  }
  </style>