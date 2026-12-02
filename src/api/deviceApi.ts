
import {
    deviceStatusSchema,
    type DeviceStatus,
} from '../types/device'

const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL ||
    'http://127.0.0.1:8000'
).replace(/\/$/, '')

export async function fetchDeviceStatus(
    signal: AbortSignal,
): Promise<DeviceStatus> {
    const response = await fetch(
        `${API_BASE_URL}/api/v1/devices/p1/status`,
        {
            method: 'GET',
            signal: AbortSignal.any([
                signal,
                AbortSignal.timeout(8000),
            ]),
            cache: 'no-store',
        },
    )

    if (!response.ok) {
        throw new Error(
            `Backend request failed: HTTP ${response.status}`,
        )
    }

    const data: unknown = await response.json()

    return deviceStatusSchema.parse(data)
}
