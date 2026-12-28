import { withCampaign } from "@/lib/campaign";
import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

export default function CareersPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    howHeard: "",
    dateOfApplication: "",
    startDate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(withCampaign(formData)),
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }

      toast({
        title: "Application Submitted!",
        description: "Thank you for your interest. We will get back to you soon.",
      });
      
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        howHeard: "",
        dateOfApplication: "",
        startDate: "",
      });
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "There was a problem submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Careers at Prime Line Tires, Inc."
        description="Join Southern California's trusted wholesale truck tire team. View open positions in tire sales, delivery, and installation."
        canonical="/careers"
      />
      <Header />
      
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12 italic"
            data-testid="text-careers-title"
          >
            Join Our Team
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-4xl"
          >
            <p className="text-xl italic text-muted-foreground mb-8">
              Prime Line Tires Inc. is looking for a Sales Executive with at least 7 years of experience, preferably with a background in the commercial semi-truck industry.
            </p>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="font-bold text-lg mb-2">About Us</h3>
                <p className="text-muted-foreground">
                  We are a growing commercial truck tire company serving Southern California. Our mission is to provide fleet operators and municipal clients with high-quality tires, competitive pricing, and exceptional service. We are seeking a motivated and experienced Outside Sales Representative to expand our presence by securing city, government, and commercial fleet accounts.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Key Responsibilities</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Prospect and develop new fleet and municipal accounts through door-to-door visits, cold calling, and networking.</li>
                  <li>Build long-term relationships with fleet managers, maintenance supervisors, and purchasing departments.</li>
                  <li>Present tailored tire solutions that reduce cost-per-mile and improve fleet efficiency.</li>
                  <li>Prepare and deliver sales proposals and negotiate contracts.</li>
                  <li>Maintain an active pipeline of leads and opportunities using CRM tools.</li>
                  <li>Collaborate with internal teams to ensure excellent customer service and account retention.</li>
                  <li>Meet or exceed monthly and quarterly sales targets.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Qualifications</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>7+ years of B2B outside sales experience, preferably in: commercial truck tires, transportation or logistics, and fleet maintenance or heavy-duty parts.</li>
                  <li>Proven track record of securing fleet or municipal contracts.</li>
                  <li>Existing relationships within the trucking or public sector industry are highly desirable.</li>
                  <li>Strong prospecting, negotiation, and closing skills.</li>
                  <li>Self-motivated with the ability to work independently.</li>
                  <li>Valid driver's license and willingness to travel locally.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Compensation & Benefits</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Competitive Base Salary (commensurate with experience)</li>
                  <li>Uncapped Commission Structure</li>
                  <li>Bonus Opportunities for landing large fleet or municipal accounts</li>
                  <li>Car Allowance or Mileage Reimbursement</li>
                  <li>Flexible Commission-Only Option for experienced independent reps</li>
                  <li>Ongoing Sales and Product Training</li>
                  <li>Opportunity for Career Growth within a rapidly expanding company</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Why Join Us?</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>High-demand, essential products with strong repeat business.</li>
                  <li>Competitive pricing and service support to help you close deals.</li>
                  <li>Entrepreneurial environment where your efforts directly impact growth.</li>
                  <li>Ability to build long-term, residual income through recurring fleet sales.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">How to Apply</h3>
                <p className="text-muted-foreground mb-2">
                  Interested candidates should submit their resume and a brief summary of their relevant experience using the form below, or email us:
                </p>
                <p className="text-muted-foreground">
                  sales@primelinetiresinc.com | (323) 342-5080
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Please include "Commercial Tire Sales Representative" in the subject line.
                </p>
              </div>
            </div>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-6">Apply Online</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Name:</label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Phone:</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Email:</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Address:</label>
                      <Input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-address"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">City:</label>
                      <Input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-city"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">State:</label>
                      <Input
                        type="text"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-state"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Zip Code:</label>
                      <Input
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-zip"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">How did you hear about this position?</label>
                    <Select
                      value={formData.howHeard}
                      onValueChange={(value) => setFormData({ ...formData, howHeard: value })}
                    >
                      <SelectTrigger className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus:ring-0" data-testid="select-how-heard">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="indeed">Indeed</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="referral">Employee Referral</SelectItem>
                        <SelectItem value="website">Company Website</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Date of Application:</label>
                      <Input
                        type="date"
                        value={formData.dateOfApplication}
                        onChange={(e) => setFormData({ ...formData, dateOfApplication: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-date"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">If hired, when can you start?</label>
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0"
                        data-testid="input-start-date"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Attach resume:</label>
                    <Input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="border rounded px-3"
                      data-testid="input-resume"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto"
                    disabled={isSubmitting}
                    data-testid="button-submit-application"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <RelatedLinks pageType="static" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
