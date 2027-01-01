import { ref, onMounted, onUnmounted } from "vue";
import {
  onViewWillEnter,
  onViewDidEnter,
  onViewWillLeave,
  onViewDidLeave,
} from "@certainbore/vue-router-app";

export interface LogEvent {
  id: number;
  kind: string;
  text: string;
  time: string;
}

export const events = ref<LogEvent[]>([]);

let sequence = 0;
let instanceSequence = 0;

export function record(kind: string, text: string) {
  events.value.unshift({
    id: ++sequence,
    kind,
    text,
    time: new Date().toLocaleTimeString("es", { hour12: false }),
  });
  if (events.value.length > 80) events.value.length = 80;
}

export function useDemoView(label: string) {
  const instance = ++instanceSequence;
  const description = label + " · #" + instance;
  onMounted(() => record("Montaje", description));
  onUnmounted(() => record("Desmontaje", description));
  onViewWillEnter(() => record("WillEnter", description));
  onViewDidEnter(() => record("DidEnter", description));
  onViewWillLeave(() => record("WillLeave", description));
  onViewDidLeave(() => record("DidLeave", description));
  return instance;
}

export const products = [
  {
    id: "1",
    name: "Auriculares Orbit",
    category: "Audio",
    art: "headphones",
    color: "lilac",
    price: "129 €",
  },
  {
    id: "2",
    name: "Lámpara Halo",
    category: "Iluminación",
    art: "lamp",
    color: "peach",
    price: "89 €",
  },
  {
    id: "3",
    name: "Altavoz Pulse",
    category: "Audio",
    art: "speaker",
    color: "mint",
    price: "99 €",
  },
  {
    id: "4",
    name: "Cámara Frame",
    category: "Fotografía",
    art: "camera",
    color: "blue",
    price: "249 €",
  },
  {
    id: "5",
    name: "Reloj Tempo",
    category: "Accesorios",
    art: "watch",
    color: "peach",
    price: "159 €",
  },
  {
    id: "6",
    name: "Botella Flow",
    category: "Accesorios",
    art: "bottle",
    color: "lilac",
    price: "39 €",
  },
];
