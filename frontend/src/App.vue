<script setup lang="ts">
import AppShell from "./components/layout/AppShell.vue";
import WindowControls from "./components/layout/WindowControls.vue";
import ThemeSwitcher from "./components/theme/ThemeSwitcher.vue";
import HelpTour from "./components/tour/HelpTour.vue";
// Example skeletons showing how each region is meant to be filled — swap
// them for real components (or render them while data loads).
import SkeletonNav from "./components/skeleton/examples/SkeletonNav.vue";
import SkeletonRail from "./components/skeleton/examples/SkeletonRail.vue";
import SkeletonNavFooter from "./components/skeleton/examples/SkeletonNavFooter.vue";
import SkeletonHeader from "./components/skeleton/examples/SkeletonHeader.vue";
import SkeletonHeaderActions from "./components/skeleton/examples/SkeletonHeaderActions.vue";
import SkeletonDashboard from "./components/skeleton/examples/SkeletonDashboard.vue";
import SkeletonActivity from "./components/skeleton/examples/SkeletonActivity.vue";
</script>

<template>
  <AppShell>
    <template #sidebar-left><SkeletonNav /></template>
    <template #sidebar-left-footer><SkeletonNavFooter /></template>
    <template #sidebar-left-rail><SkeletonRail /></template>
    <template #header><SkeletonHeader /></template>
    <template #header-actions><SkeletonHeaderActions /></template>
    <SkeletonDashboard />
    <template #sidebar-right><SkeletonActivity /></template>
  </AppShell>
  <WindowControls />
  <div class="floating-actions">
    <HelpTour />
    <ThemeSwitcher />
  </div>
</template>
