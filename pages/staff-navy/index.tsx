import { useTranslation } from "next-i18next";
import { StaffView } from "@/features/staff/views/Staff";
import { GroupedStaffResponse } from "@/features/staff/interfaces";
import { fetchStaffData } from "@/features/staff/actions/get-staff.server";
import { paths } from "@/shared/constants";
import { PageTransition } from "@/shared/layouts";
import Layout from "@/shared/layouts/Layout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticPropsContext } from "next";

type Props = {
    staff: GroupedStaffResponse;
    isFallback: boolean;
}

const StaffPage = ({ staff, isFallback }: Props) => {
    const { t } = useTranslation("common");

    return (
        <Layout
            isFallback={ isFallback }
            title={t('seo.staffMetaTitle')}
            heading={ t('seo.staffH1') }
            description={t('seo.staffMetaDescription')}
            textPage={t('nav.bans')}
            linkPage={ paths.bans }
            url={ paths.staff }
        >
            <PageTransition>
                <StaffView staff={ staff } />
            </PageTransition>
        </Layout>
    )
};

export default StaffPage;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
    const { data: staff, revalidate, isFallback } = await fetchStaffData();

    return {
        props: {
            staff,
            isFallback,
            ...(await serverSideTranslations(locale ?? 'es', ['common', 'staff'])),
        },
        revalidate,
    };
}
