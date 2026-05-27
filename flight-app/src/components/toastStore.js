let toastId = 0;
let addToastFn = null;

export function showToast(message, type = 'success') {
  if (addToastFn) {
    addToastFn({ id: ++toastId, message, type });
  }
}

export function bindToast(addToast) {
  addToastFn = addToast;
  return () => {
    addToastFn = null;
  };
}
