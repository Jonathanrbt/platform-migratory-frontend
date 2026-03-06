/* eslint-disable @typescript-eslint/no-explicit-any */
export const getObjectDiff = (original: Record<string, any>, updated: Record<string, any>) => {
  const diff: Record<string, { old: any; new: any }> = {};
  const payload: Record<string, any> = {};

  for (const key in updated) {
    if (updated[key] !== original[key] && updated[key] !== undefined) {
      // Si el campo original es null o undefined y el nuevo es string vacío, ignoramos
      if ((original[key] == null || original[key] === '') && updated[key] === '') {
        continue;
      }
      diff[key] = { old: original[key] || '(vacío)', new: updated[key] };
      payload[key] = updated[key];
    }
  }

  return { diff, payload };
};
