
import { z } from 'zod'

export const deviceStatusSchema = z.object({
    device_id: z.literal('p1'),

    mode: z.enum(['simulation', 'live']),

    connected: z.boolean(),

    firmware_state: z.string().nullable(),

    homed_axes: z.array(z.enum(['x', 'y', 'z'])),

    position: z.object({
        x: z.number().finite(),
        y: z.number().finite(),
        z: z.number().finite(),
    }).nullable(),

    job_state: z.string().nullable(),

    observed_at: z.string().datetime({ offset: true }),

    detail: z.string(),

    motion_enabled: z.literal(false),
})

export type DeviceStatus = z.infer<typeof deviceStatusSchema>

export type DeviceMode = DeviceStatus['mode']

export type Axis = DeviceStatus['homed_axes'][number]

export type DevicePosition = NonNullable<DeviceStatus['position']>
