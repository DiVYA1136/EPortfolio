/** True on devices with a precise pointer (a mouse or trackpad), where hover effects make sense. */
export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
