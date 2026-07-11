import Banner from "@/component/homepage/Banner";
import EventCategories from "@/component/homepage/EventCategories";
import FeaturedEvents from "@/component/homepage/FeaturedSection";
import FinalCTA from "@/component/homepage/FinalCTA";
import LuxuryExperience from "@/component/homepage/LuxuryExperience";
import PlanningProcess from "@/component/homepage/PlanningProcess";
import WhyChooseConfluxa from "@/component/homepage/WhyChooseConfluxa";

export default function Home() {
  return (
    <div className="pt-20">
      <Banner />
      <FeaturedEvents />
      <EventCategories />
      <WhyChooseConfluxa />
      <LuxuryExperience />
      <PlanningProcess />
      <FinalCTA />
    </div>
  );
}
