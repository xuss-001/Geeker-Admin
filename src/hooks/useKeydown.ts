import { onMounted, onBeforeUnmount } from "vue";

interface UseKeydownOptions {
  key: string | string[];
  handler: (e: KeyboardEvent) => void;
  target?: EventTarget;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
}

export const useKeydown = (options: UseKeydownOptions) => {
  const { key, handler, target = document, ctrl = false, shift = false, alt = false, meta = false } = options;

  const listener = (e: KeyboardEvent) => {
    if (e.ctrlKey !== ctrl || e.shiftKey !== shift || e.altKey !== alt || e.metaKey !== meta) {
      return;
    }

    const keys = Array.isArray(key) ? key : [key];
    if (keys.some(k => e.code === k || e.code === `Numpad${k}`)) {
      handler(e);
    }
  };

  onMounted(() => {
    target.addEventListener("keydown", listener);
  });

  onBeforeUnmount(() => {
    target.removeEventListener("keydown", listener);
  });
};