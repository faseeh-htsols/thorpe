import Team from "./team";
import TeamBanner from "./banner";
import PartnersWith from "@/components/partners-with";
import QuickAppointments from "@/components/quick-appointments";

const Main = () => {
  return (
    <>
      <TeamBanner />
      <Team />
      <PartnersWith />
      <QuickAppointments />
    </>
  );
};

export default Main;
