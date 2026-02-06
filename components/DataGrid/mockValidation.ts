/* eslint-disable @typescript-eslint/no-unused-vars */
import { ValidatorResult } from './types';

// Simple mocked async validator that randomly fails to simulate server-side validation.
export const mockValidate = async (_value: unknown): Promise<ValidatorResult> => {
  // simulate network latency
  await new Promise(r => setTimeout(r, 120 + Math.random() * 180));
  const fail = Math.random() < 0.08; // 8% failure
  if (fail) return { ok: false, message: 'Simulated validation failure' };
  return { ok: true };
};

export default mockValidate;
