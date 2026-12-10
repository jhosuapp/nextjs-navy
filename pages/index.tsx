import dynamic from "next/dynamic";
import { HomeView } from "@/features/home/views/Home.view";
import { TierlistResumeResponse } from "@/features/home/interfaces";
import { fetchResumeData } from "@/features/home/actions/get-resume.server";
import { PageTransition } from "@/shared/layouts";
import Layout from "@/shared/layouts/Layout";
import { paths } from "@/shared/constants";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticPropsContext } from "next";
import { useHomeFaqs } from "@/features/home/hooks/useHomeFaqs";

const ToastContainer = dynamic(() => import('react-toastify').then(mod => mod.ToastContainer), { ssr: false });

type Props = {
    resume: TierlistResumeResponse;
    isFallback: boolean;
}

const HomePage = ({ resume, isFallback }: Props) => {
    const { t } = useTranslation("common");
    const { faqLd } = useHomeFaqs();

    return (
        <Layout
            isFallback={ isFallback }
            title={t('seo.homeMetaTitle')}
            heading={ t('seo.homeH1') }
            jsonLd={ [faqLd] }
            description={t('seo.homeMetaDescription')}
            textPage={t('nav.tierlist')}
            linkPage={paths.tierlist}
        >
            <ToastContainer />
            <PageTransition>
                <HomeView resume={ resume } />
            </PageTransition>
        </Layout>
    )
};

export default HomePage;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
    const { data: resume, revalidate, isFallback } = await fetchResumeData();

    return {
        props: {
            resume,
            isFallback,
            ...(await serverSideTranslations(locale ?? 'es', ['common', 'home'])),
        },
        revalidate,
    };
}
