import type { GetServerSideProps } from "next";
import { buildSitemapXml } from "@/shared/seo/sitemap";

// Sitemap generado desde `SITEMAP_ENTRIES`: no hay que mantener un XML a mano.
const Sitemap = (): null => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=3600");
    res.write(buildSitemapXml());
    res.end();
    return { props: {} };
};

export default Sitemap;
