import type { Status } from './api';

export const STATUS_LABEL: Record<Status, string> = {
  AVAILABLE: 'Disponível',
  SOLD: 'Vendido',
  RESERVED: 'Reservado',
};

export const BADGE_CLS: Record<Status, string> = {
  SOLD: 'bg-red-950 text-red-300',
  AVAILABLE: 'bg-green-950 text-green-300',
  RESERVED: 'bg-amber-950 text-amber-300',
};

export const UNIT_BG: Record<Status, string> = {
  AVAILABLE: 'bg-green-500',
  SOLD: 'bg-red-500',
  RESERVED: 'bg-amber-500',
};
