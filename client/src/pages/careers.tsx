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
        body: JSON.stringify(formData),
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
              Prime Line Tires Inc. is looking for a Sales Executive with at least 10 years of experience, preferably with a background in the commercial semi-truck industry.
            </p>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="font-bold text-lg mb-2">Key Responsibilities:</h3>
                <p className="text-muted-foreground mb-2">
                  <span className="font-semibold text-foreground">Door-to-Door Sales:</span> Actively visit commercial truck operators, small to medium transportation fleets, and tire dealers to introduce and sell our truck tire products.
                </p>
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Remote Work Flexibility:</span> Depending on proven success in the role, remote options can be considered.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Qualifications:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Minimum of 10 years of experience in door-to-door sales, field sales, and commercial tire sales.</li>
                  <li>Hard-working and highly motivated individual with a strong desire to meet and exceed sales targets.</li>
                  <li>Excellent communication and interpersonal skills to engage potential customers.</li>
                </ul>
              </div>

              <p className="font-bold">
                Compensation: For highly skilled sales account executive make up to 150k a year plus commission.
              </p>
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
