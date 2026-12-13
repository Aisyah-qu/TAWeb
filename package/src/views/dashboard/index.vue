
<template>
  <v-container fluid class="home-page">

    <!-- Judul halaman -->
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold">
        Beranda Lunar 🌙
      </h1>

      <p class="text-subtitle-1 text-medium-emphasis mt-2">
        Selamat datang! Yuk, catat dan kenali siklusmu.
      </p>
    </div>

    <!-- Status hari ini -->
    <v-card rounded="lg" class="pa-5 mb-6" elevation="2">
      <p class="text-subtitle-1 font-weight-medium">
        Status Hari Ini
      </p>

      <h2 class="text-h5 mt-3">
        Belum ada catatan
      </h2>

      <p class="text-body-2 text-medium-emphasis mt-2">
        Tambahkan catatan untuk mengetahui status harianmu.
      </p>
    </v-card>

    <!-- Ringkasan -->
    <h2 class="text-h6 font-weight-bold mb-3">
      Ringkasan
    </h2>

    <v-row>
      <v-col cols="12" sm="6">
        <v-card rounded="lg" class="pa-4" elevation="1">
          <p class="text-body-2 text-medium-emphasis">
            Hari Menstruasi
          </p>
          <h2 class="text-h4 mt-2">-</h2>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6">
        <v-card rounded="lg" class="pa-4" elevation="1">
          <p class="text-body-2 text-medium-emphasis">
            Hari Suci
          </p>
          <h2 class="text-h4 mt-2">-</h2>
        </v-card>
      </v-col>
    </v-row>

  </v-container>
</template>

<style scoped>
.home-page {
  padding: 24px;
}
</style>
