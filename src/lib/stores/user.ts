// src/lib/stores/user.ts
import { writable } from 'svelte/store';

export type User = {
  id: number;
  username: string;
  email: string;
};

export const user = writable<User | null>(null);
//export const user = writable(null);