import HeroSection from '../components/HeroSection';
import DetailCards from '../components/DetailsCardContainerSection';
import PrizePool from "../components/PrizePoolSection"


export default function Home(){
    return(
        <>
            <div>
                <HeroSection />
                <DetailCards />
                <PrizePool />
            </div>
        </>
    )
}