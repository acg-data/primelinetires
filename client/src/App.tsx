import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Landing from "@/pages/landing";
import Save30 from "@/pages/save30";
import MTR02Page from "@/pages/mtr02";
import MAR02Page from "@/pages/mar02";
import MAM08Page from "@/pages/mam08";
import MDL05Page from "@/pages/mdl05";
import MDR06Page from "@/pages/mdr06";
import SL101Page from "@/pages/sl101";
import DL301Page from "@/pages/dl301";
import TL001Page from "@/pages/tl001";
import DeliverorDPage from "@/pages/deliveror-d";
import ExpressorTPage from "@/pages/expressor-t";
import AT570Page from "@/pages/at570";
import AT552Page from "@/pages/at552";
import AT563Page from "@/pages/at563";
import AS673Page from "@/pages/as673";
import AS600Page from "@/pages/as600";
import ArisunAS600Page from "@/pages/arisun-as600";
import AD737Page from "@/pages/ad737";
import AD759Page from "@/pages/ad759";
import AD755Page from "@/pages/ad755";
import ArisunPage from "@/pages/arisun";
import RBPPage from "@/pages/rbp";
import DynamoPage from "@/pages/dynamo";
import AplusPage from "@/pages/aplus";
import ContactPage from "@/pages/contact";
import CareersPage from "@/pages/careers";
import LocationsPage from "@/pages/locations";
import DynamicLocationPage from "@/pages/truck-tires/[slug]";
import BlogPage from "@/pages/blog";
import BlogPostPage from "@/pages/blog-post";
import PrivacyPolicyPage from "@/pages/privacy-policy";
import ReturnPolicyPage from "@/pages/return-policy";
import ThankYouPage from "@/pages/thank-you";
import PirelliPage from "@/pages/pirelli";
import H89EVOPage from "@/pages/h89evo";
import R89Page from "@/pages/r89";
import H94Page from "@/pages/h94";
import FH01Page from "@/pages/fh01";
import MG89Page from "@/pages/mg89";
import G02ProPage from "@/pages/g02pro";
import FG01Page from "@/pages/fg01";
import R89DrivePage from "@/pages/r89-drive";
import H89EvoDrivePage from "@/pages/h89-evo-drive";
import H94DrivePage from "@/pages/h94-drive";
import H89TrailerPage from "@/pages/h89-trailer";
import FH01EnergyPage from "@/pages/fh01-energy";
import R02ProwaySteerPage from "@/pages/r02-proway-steer";
import FR01Page from "@/pages/fr01";
import R02ProfuelSteerPage from "@/pages/r02-profuel-steer";
import R89CsDrivePage from "@/pages/r89-cs-drive";
import R02ProwayDrivePage from "@/pages/r02-proway-drive";
import TR01Page from "@/pages/tr01";
import R02ProfuelDrivePage from "@/pages/r02-profuel-drive";
import R02ProTrailer225Page from "@/pages/r02-pro-trailer-225";
import H89RegionalTrailerPage from "@/pages/h89-regional-trailer";
import FH15Page from "@/pages/fh15";
import R02ProTrailer175195Page from "@/pages/r02-pro-trailer-175-195";
import U02UrbanEProPage from "@/pages/u02-urban-e-pro-multiaxle";
import MC01Page from "@/pages/mc01";
import G02OnOffMultiaxlePage from "@/pages/g02-on-off-multiaxle";
import FG85Page from "@/pages/fg85";
import G02OnOffDrivePage from "@/pages/g02-on-off-drive";
import TG01Page from "@/pages/tg01";
import TG85Page from "@/pages/tg85";
import S02PistaPage from "@/pages/s02-pista";
import PS22PistaPage from "@/pages/ps22-pista";
import TQ01Page from "@/pages/tq01";
import FirestonePage from "@/pages/firestone";
import FirestoneFS591Page from "@/pages/firestone-fs591";
import BridgestonePage from "@/pages/bridgestone";
import BridgestoneR213EcopiaPage from "@/pages/bridgestone-r213-ecopia";
import YokohamaPage from "@/pages/yokohama";
import YokohamaRY617Page from "@/pages/yokohama-ry617";
import ContinentalPage from "@/pages/continental";
import ContinentalEcoplusHS3Page from "@/pages/continental-ecoplus-hs3";
import BrochurePage from "@/pages/brochure";

function Router() {
  return (
    <Switch>
      <Route path="/">{() => <Home />}</Route>
      <Route path="/landing" component={Landing} />
      <Route path="/save30" component={Save30} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/brochure" component={BrochurePage} />
      <Route path="/careers" component={CareersPage} />
      <Route path="/locations" component={LocationsPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/privacy" component={PrivacyPolicyPage} />
      <Route path="/returns" component={ReturnPolicyPage} />
      <Route path="/thanks" component={ThankYouPage} />
      <Route path="/mtr02" component={MTR02Page} />
      <Route path="/mar02" component={MAR02Page} />
      <Route path="/mam08" component={MAM08Page} />
      <Route path="/mdl05" component={MDL05Page} />
      <Route path="/mdr06" component={MDR06Page} />
      <Route path="/sl101" component={SL101Page} />
      <Route path="/dl301" component={DL301Page} />
      <Route path="/tl001" component={TL001Page} />
      <Route path="/deliveror-d" component={DeliverorDPage} />
      <Route path="/expressor-t" component={ExpressorTPage} />
      <Route path="/at570" component={AT570Page} />
      <Route path="/at552" component={AT552Page} />
      <Route path="/at563" component={AT563Page} />
      <Route path="/as673" component={AS673Page} />
      <Route path="/as600" component={AS600Page} />
      <Route path="/arisun-as600" component={ArisunAS600Page} />
      <Route path="/ad737" component={AD737Page} />
      <Route path="/ad759" component={AD759Page} />
      <Route path="/ad755" component={AD755Page} />
      <Route path="/arisun" component={ArisunPage} />
      <Route path="/rbp" component={RBPPage} />
      <Route path="/dynamo" component={DynamoPage} />
      <Route path="/aplus" component={AplusPage} />
      <Route path="/pirelli" component={PirelliPage} />
      <Route path="/h89evo" component={H89EVOPage} />
      <Route path="/r89" component={R89Page} />
      <Route path="/h94" component={H94Page} />
      <Route path="/fh01" component={FH01Page} />
      <Route path="/mg89" component={MG89Page} />
      <Route path="/g02pro" component={G02ProPage} />
      <Route path="/fg01" component={FG01Page} />
      <Route path="/r89-drive" component={R89DrivePage} />
      <Route path="/h89-evo-drive" component={H89EvoDrivePage} />
      <Route path="/h94-drive" component={H94DrivePage} />
      <Route path="/h89-trailer" component={H89TrailerPage} />
      <Route path="/fh01-energy" component={FH01EnergyPage} />
      <Route path="/r02-proway-steer" component={R02ProwaySteerPage} />
      <Route path="/fr01" component={FR01Page} />
      <Route path="/r02-profuel-steer" component={R02ProfuelSteerPage} />
      <Route path="/r89-cs-drive" component={R89CsDrivePage} />
      <Route path="/r02-proway-drive" component={R02ProwayDrivePage} />
      <Route path="/tr01" component={TR01Page} />
      <Route path="/r02-profuel-drive" component={R02ProfuelDrivePage} />
      <Route path="/r02-trailer-225" component={R02ProTrailer225Page} />
      <Route path="/h89-reg-trailer" component={H89RegionalTrailerPage} />
      <Route path="/fh15" component={FH15Page} />
      <Route path="/r02-trailer-175" component={R02ProTrailer175195Page} />
      <Route path="/u02-urban-e-pro" component={U02UrbanEProPage} />
      <Route path="/mc01" component={MC01Page} />
      <Route path="/g02-multiaxle" component={G02OnOffMultiaxlePage} />
      <Route path="/fg85" component={FG85Page} />
      <Route path="/g02-off-drive" component={G02OnOffDrivePage} />
      <Route path="/tg01" component={TG01Page} />
      <Route path="/tg85" component={TG85Page} />
      <Route path="/s02-pista" component={S02PistaPage} />
      <Route path="/ps22-pista" component={PS22PistaPage} />
      <Route path="/tq01" component={TQ01Page} />
      <Route path="/firestone" component={FirestonePage} />
      <Route path="/fs591" component={FirestoneFS591Page} />
      <Route path="/bridgestone" component={BridgestonePage} />
      <Route path="/r213-ecopia" component={BridgestoneR213EcopiaPage} />
      <Route path="/yokohama" component={YokohamaPage} />
      <Route path="/ry617" component={YokohamaRY617Page} />
      <Route path="/continental" component={ContinentalPage} />
      <Route path="/ecoplus-hs3" component={ContinentalEcoplusHS3Page} />
      <Route path="/truck-tires/:slug" component={DynamicLocationPage} />
      <Route path="/privacy-policy">{() => <Redirect to="/privacy" />}</Route>
      <Route path="/return-policy">{() => <Redirect to="/returns" />}</Route>
      <Route path="/thank-you">{() => <Redirect to="/thanks" />}</Route>
      <Route path="/firestone-fs591">{() => <Redirect to="/fs591" />}</Route>
      <Route path="/bridgestone-r213-ecopia">{() => <Redirect to="/r213-ecopia" />}</Route>
      <Route path="/yokohama-ry617">{() => <Redirect to="/ry617" />}</Route>
      <Route path="/continental-ecoplus-hs3">{() => <Redirect to="/ecoplus-hs3" />}</Route>
      <Route path="/u02-urban-e-pro-multiaxle">{() => <Redirect to="/u02-urban-e-pro" />}</Route>
      <Route path="/g02-on-off-multiaxle">{() => <Redirect to="/g02-multiaxle" />}</Route>
      <Route path="/g02-on-off-drive">{() => <Redirect to="/g02-off-drive" />}</Route>
      <Route path="/h89-regional-trailer">{() => <Redirect to="/h89-reg-trailer" />}</Route>
      <Route path="/r02-pro-trailer-225">{() => <Redirect to="/r02-trailer-225" />}</Route>
      <Route path="/r02-pro-trailer-175-195">{() => <Redirect to="/r02-trailer-175" />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
