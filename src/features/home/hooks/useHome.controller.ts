import { useTranslation } from "next-i18next";
import { ITranslations } from "@/shared/interfaces/globals";
import { TierlistResumeResponse } from "../interfaces";
import { useResumeQuery } from "./useResume.query";
import { useHomeFaqs } from "./useHomeFaqs";
import type { FaqItem } from "@/shared/seo/jsonLd";

type Props = {
    initialResume: TierlistResumeResponse;
};

type HomeController = {
    t: ITranslations;
    resume: TierlistResumeResponse;
    faqs: FaqItem[];
};

const useHomeController = ({ initialResume }: Props): HomeController => {
    const { t } = useTranslation("home");
    const { data: resume } = useResumeQuery(initialResume);
    const { faqs } = useHomeFaqs();

    return { t, resume, faqs };
};

export { useHomeController };
