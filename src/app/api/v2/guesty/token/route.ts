// =====================================================================
// GET /api/v2/guesty/token
// Cadangan token untuk browser (quote / payment) bila BE /guesty/token gagal.
// Server: cache -> BE -> Guesty /oauth2/token (client_id & secret di .env).
// Response dibuat mirip BE: { result: { accessToken } }
// =====================================================================
import { NextResponse } from 'next/server'
import {
    getGuestyServerToken,
    getGuestyServerTokenInfo,
} from '@/service/api/guesty/server/_guestyServerV2.config'

export const dynamic = 'force-dynamic'

export const GET = async () => {
    try {
        const accessToken = await getGuestyServerToken()
        const info = getGuestyServerTokenInfo()

        return NextResponse.json(
            {
                result: {
                    accessToken,
                    source: info?.source || '',
                    expiresAt: info?.expMs
                        ? new Date(info.expMs).toISOString()
                        : '',
                },
            },
            { headers: { 'Cache-Control': 'no-store' } },
        )
    } catch (err: any) {
        console.error('Guesty token error:', err?.message)
        return NextResponse.json(
            { message: 'Gagal mengambil token Guesty' },
            { status: 502 },
        )
    }
}
