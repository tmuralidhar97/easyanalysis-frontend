
import { useEffect, useState } from 'react'
import { fetchDeviceStatus } from '../api/deviceApi'
import type { DeviceStatus } from '../types/device'

const REFRESH_INTERVAL = 2000
const STALE_TIMEOUT = 10000

export function useDeviceStatus() {
    const [data, setData] = useState<DeviceStatus | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [now, setNow] = useState(() => Date.now())

    useEffect(() => {
        const controller = new AbortController()

        let timer: ReturnType<typeof setTimeout>

        async function refresh() {
            try {
                const status = await fetchDeviceStatus(
                    controller.signal,
                )

                if (controller.signal.aborted) return

                setData(status)
                setError(null)
            } catch (err) {
                if (controller.signal.aborted) return

                setError(
                    err instanceof Error
                        ? err.message
                        : 'Unable to retrieve device status',
                )
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                    setNow(Date.now())

                    timer = setTimeout(
                        refresh,
                        REFRESH_INTERVAL,
                    )
                }
            }
        }

        void refresh()

        const clock = setInterval(() => {
            setNow(Date.now())
        }, 1000)

        return () => {
            controller.abort()
            clearTimeout(timer)
            clearInterval(clock)
        }
    }, [])

    const isStale =
        data === null ||
        now - Date.parse(data.observed_at) > STALE_TIMEOUT

    return {
        data,
        loading,
        error,
        isStale,
        isAvailable:
            data?.connected === true &&
            !isStale &&
            error === null,
    }
}
