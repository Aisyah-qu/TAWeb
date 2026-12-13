
<script setup lang="ts">
import { ref, computed } from 'vue';

// Menyimpan tanggal yang sedang dipilih
const selectedDate = ref(new Date());

// Menyimpan bulan yang sedang ditampilkan
const currentDate = ref(new Date());

// Menyimpan status tanggal yang dipilih
const selectedStatus = ref('Belum dicatat');

// Pilihan status
const statusOptions = [
  'Menstruasi',
  'Suci',
  'Belum dicatat'
];

// Nama bulan
const monthNames = [
  'Januari', 'Februari', 'Maret', 'April',
  'Mei', 'Juni', 'Juli', 'Agustus',
  'September', 'Oktober', 'November', 'Desember'
];

// Nama hari
const dayNames = [
  'Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'
];

// Menampilkan nama bulan dan tahun
const monthTitle = computed(() => {
  return `${monthNames[currentDate.value.getMonth()]} ${currentDate.value.getFullYear()}`;
});

// Membuat susunan tanggal kalender
const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear();
  const month = currentDate.value.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    days.push(day);
  }

  return days;
});

// Berpindah bulan
function changeMonth(amount: number) {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() + amount,
    1
  );
}

// Memilih tanggal
function selectDate(day: number | null) {
  if (day === null) return;

  selectedDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth(),
    day
  );
}
</script>

<template>
  <v-container fluid>
    <h1 class="text-h4 font-weight-bold mb-2">
      Kalender Lunar
    </h1>

    <p class="text-medium-emphasis mb-6">
      Pantau dan catat siklus menstruasi serta masa sucimu.
    </p>

    <v-card rounded="lg" elevation="2" class="pa-4">

      <!-- Navigasi bulan -->
      <div class="d-flex align-center justify-space-between mb-5">
        <v-btn icon="mdi-chevron-left" variant="text"
          @click="changeMonth(-1)" />

        <h2 class="text-h6 font-weight-bold">
          {{ monthTitle }}
        </h2>

        <v-btn icon="mdi-chevron-right" variant="text"
          @click="changeMonth(1)" />
      </div>

      <!-- Nama hari -->
      <v-row dense>
        <v-col
          v-for="day in dayNames"
          :key="day"
          cols="12"
          class="text-center font-weight-bold"
          style="max-width: 14.2857%; flex: 0 0 14.2857%;"
        >
          {{ day }}
        </v-col>
      </v-row>

      <!-- Tanggal kalender -->
      <v-row dense>
        <v-col
          v-for="(day, index) in calendarDays"
          :key="index"
          cols="12"
          style="max-width: 14.2857%; flex: 0 0 14.2857%;"
        >
          <v-btn
            block
            rounded="lg"
            size="small"
            :variant="
              day === selectedDate.getDate() &&
              currentDate.getMonth() === selectedDate.getMonth() &&
              currentDate.getFullYear() === selectedDate.getFullYear()
                ? 'flat'
                : 'text'
            "
            :color="
              day === selectedDate.getDate() &&
              currentDate.getMonth() === selectedDate.getMonth() &&
              currentDate.getFullYear() === selectedDate.getFullYear()
                ? 'primary'
                : undefined
            "
            :disabled="day === null"
            @click="selectDate(day)"
          >
            {{ day }}
          </v-btn>
        </v-col>
      </v-row>

    </v-card>

    <!-- Tanggal terpilih -->
    <v-card rounded="lg" elevation="1" class="pa-4 mt-5">
      <p class="text-subtitle-1 font-weight-medium">
        Tanggal yang dipilih
      </p>

      <h2 class="text-h6 mt-2">
        {{ selectedDate.getDate() }}
        {{ monthNames[selectedDate.getMonth()] }}
        {{ selectedDate.getFullYear() }}
      </h2>
      <v-select
  v-model="selectedStatus"
  :items="statusOptions"
  label="Status hari ini"
  variant="outlined"
  class="mt-4"
  hide-details
/>
    </v-card>

  </v-container>
</template>
