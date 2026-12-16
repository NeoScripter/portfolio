import AppTitle from '@/components/layout/AppTitle';
import Faqs from './partials/Faqs';
import Featured from './partials/Featured';
import Hero from './partials/Hero';
import Intro from './partials/Intro';
import Services from './partials/Services';
import Upsides from './partials/Upsides';
import Videos from './partials/Videos';
import AppLayout from '@/layouts/AppLayout';

const Home = () => {
    return (
        <AppLayout>
            <AppTitle titleEn="Home" titleRu="Главная" />
            <Hero />
            <Intro />
            <Featured />
            <Services />
            <Videos />
            <Upsides />
            <Faqs />
        </AppLayout>
    );
};

export default Home;
