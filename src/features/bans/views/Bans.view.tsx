import type { JSX } from "react";
import { motion } from 'framer-motion';
import { Container } from "@/shared/components/container/Container"
import { SampleDataBadge } from "@/shared/components/sample-data-badge/SampleDataBadge";
import { CardWrappersecondary } from "@/shared/components/card-wrapper-secondary/CardWrapperSecondary"
import { Button } from "@/shared/components/button/Button"
import { NotFound } from "@/shared/components/not-found/NotFound"
import { Feedback } from "@/shared/components/feedback/Feedback"
import { EmptyState } from "@/shared/components/empty-state/EmptyState";
import { CardBan } from "../components/card-ban/CardBan"
import { fadeInMotion } from "@/shared/motion/fadeIn.motion";
import { useBansController } from '../hooks';
import { fadeUpMotion } from "@/shared/motion/fadeUp.motion";
import { BansResponse } from "../interfaces";

type Props = {
    bans: BansResponse;
}

const BansView = ({ bans }: Props): JSX.Element => {
    const {
        activeBansPaginated,
        activeBans,
        getDuration,
        handleLoadMoreActive,
        value,
        t
    } = useBansController(bans);

    return (
        <Container className="!mt-5 lg:!mt-10" isFirst isLast>
            <SampleDataBadge />
            <CardWrappersecondary
                title={ t('hero.active') }
                placeholder={ t('hero.search') }
                hasSearch
            >
                {value && (
                    <NotFound
                        text={`${activeBans.length} ${t('search.users')}`}
                        description={t('search.resultsFound', { count: activeBans.length, value })}
                    />
                )}
                {value && !activeBans.length && (
                    <Feedback texFeedback={ t('search.resultsNotFound') } />
                )}
                {!value && !activeBans.length && (
                    <EmptyState title={ t('empty.title') } description={ t('empty.description') } className="col-span-full" />
                )}
                {activeBansPaginated.visibleItems.map((data, index) => (
                    <motion.div
                        layout
                        {...fadeUpMotion(getDuration(index), 1)}
                        key={`${data.nick}-bans-actives`}
                    >
                        <CardBan
                            data={ data }
                            isFadeUp={ (index > 2 && !value) ? false : true }
                            t={ t }
                        />
                    </motion.div>
                ))}
            </CardWrappersecondary>
            {activeBansPaginated.hasMore && (
                <motion.div className='flex justify-center w-full mt-10 relative overflow-hidden'>
                    <Button
                        onClick={ handleLoadMoreActive }
                        text={t('cta')}
                        style={'secondary'}
                        {...fadeUpMotion(0.56, 0.13)}
                    />
                </motion.div>
            )}
        </Container>
    )
}

export { BansView }
