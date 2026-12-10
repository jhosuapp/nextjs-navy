import type { NextApiRequest, NextApiResponse } from "next"
import { withRateLimit } from "@/config/lib/rateLimit"
import { getResumeData } from "@/features/home/actions/get-resume.server"
import { setDataSource, withDbFallback } from "@/config/lib/dbFallback"
import { getDummyResume } from "@/shared/fallback/home.dummy"

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" })
  }

  // Sección en vivo: sin `getCache`/`setCache` ni cache de CDN, o el home
  // volvería a mostrar resultados desfasados.
  res.setHeader("Cache-Control", "no-store")
  const { data, isFallback } = await withDbFallback("api/tierlist/resume", getResumeData, () => getDummyResume())
  setDataSource(res, isFallback)
  return res.status(200).json(data)
}

export default withRateLimit(handler)
