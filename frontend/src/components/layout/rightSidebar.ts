import { ref } from "vue";

// Shared open/closed state of the right sidebar: toggled from the content
// header, closed from the sidebar itself, opened by the guided tour.
// Hidden by default to give the canvas the space.
export const rightSidebarOpen = ref(false);
