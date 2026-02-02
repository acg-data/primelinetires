import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import MTR02Page from "@/pages/mtr02";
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/careers" component={CareersPage} />
      <Route path="/locations" component={LocationsPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/return-policy" component={ReturnPolicyPage} />
      <Route path="/thank-you" component={ThankYouPage} />
      <Route path="/mtr02" component={MTR02Page} />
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
      <Route path="/ad737" component={AD737Page} />
      <Route path="/ad759" component={AD759Page} />
      <Route path="/ad755" component={AD755Page} />
      <Route path="/arisun" component={ArisunPage} />
      <Route path="/rbp" component={RBPPage} />
      <Route path="/dynamo" component={DynamoPage} />
      <Route path="/aplus" component={AplusPage} />
      <Route path="/truck-tires/:slug" component={DynamicLocationPage} />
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
