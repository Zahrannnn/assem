import type { BootLine } from '../types'

export const bootSequence: BootLine[] = [
  { time: '0.01s', message: 'initializing api gateway' },
  { time: '0.02s', message: 'mounting 33 routes' },
  { time: '0.04s', message: 'connecting postgres' },
  { time: '0.06s', message: 'postgres: connected (12ms)' },
  { time: '0.07s', message: 'connecting redis' },
  { time: '0.08s', message: 'redis: connected (3ms)' },
  { time: '0.10s', message: 'registering signalr hubs' },
  { time: '0.11s', message: 'hubs: 3 registered' },
  { time: '0.13s', message: 'binding jwt validator' },
  { time: '0.14s', message: 'jwt: ready' },
  { time: '0.16s', message: 'starting kestrel server' },
  { time: '0.18s', message: 'kestrel: listening on :5000' },
  { time: '0.19s', message: 'application ready', ready: true },
]

export const LINE_INTERVAL = 160
export const HOLD_DURATION = 520
