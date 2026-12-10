import type { JSX } from "react";
import dynamic from "next/dynamic";
import { Container } from "@/shared/components/container/Container";
import { SampleDataBadge } from "@/shared/components/sample-data-badge/SampleDataBadge";
import { Hero } from "../components/hero/Hero";
import { Results } from "../components/results/Results";
import { TotalTests } from "../components/totalt-tests/TotalTests";
import { Faq } from "../components/faq/Faq";
import { FlowersFirstScreen } from "../components/parallax/Parallax";
import { useHomeController, useVimeoModal } from '../hooks';
import { TierlistResumeResponse } from "../interfaces";

const VideoModal = dynamic(
    () => import('../components/video-modal/VideoModal').then(m => m.VideoModal),
    { ssr: false, loading: () => null }
);

const DEFAULT_VIDEO_ID = 715502900;

type Props = {
    resume: TierlistResumeResponse;
}

const HomeView = ({ resume: initialResume }: Props): JSX.Element => {
    const vimeo = useVimeoModal();
    const { t, resume, faqs } = useHomeController({ initialResume });

    return (
        <>
            <Container className="!mt-0 lg:!mt-8" isFirst>
                <FlowersFirstScreen />
                <Hero
                    t={ t }
                    handleOpenVideoModal={ () => vimeo.openModal('715502900') }
                />
            </Container>
            <Container className="!mt-10 lg:!mt-32">
                <SampleDataBadge />
                <Results
                    lTests={ resume.latest_l_tests }
                    hTests={ resume.latest_h_tests }
                    t={ t }
                />
            </Container>
            <Container className="!mt-40 lg:!mt-64">
                <TotalTests
                    totalTests={ resume.total_tests }
                    t={ t }
                />
            </Container>
            <Container className="!mt-8 lg:!mt-0" id="faq" isLast>
                <Faq faqs={ faqs } t={ t } />
            </Container>
            <VideoModal
                vimeo={ vimeo }
                iframeSrc={`https://player.vimeo.com/video/${DEFAULT_VIDEO_ID}?h=6220f41888&title=0&byline=0&portrait=0&speed=0&badge=0&autopause=0&player_id=0&app_id=58479&controls=0`}
                t={ t }
            />
        </>
    )
}

export { HomeView }
