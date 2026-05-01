import { useState } from "react";
import { siteData } from "../config/siteData";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionTitle } from "../components/common/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle } from "lucide-react";

export default function Contact() {
  const { contact } = siteData;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        title={contact.hero.title}
        subtitle={contact.hero.subtitle}
        backgroundImage={contact.hero.backgroundImage}
      />

      <Section className="bg-[#0a0a0f]">
        <div className="flex flex-col gap-16 max-w-4xl mx-auto">

          {/* ================= TOP (INFO) ================= */}
          <div className="flex flex-col gap-8">

            <SectionTitle
              label="Find Us"
              title="We're Here For You"
              subtitle="Whether you need prayer, pastoral support, or just want to connect — reach out."
            />

            <div className="space-y-6">
              {contact.details.map((d) => (
                <div key={d.label} className="flex gap-4 items-start">
                  <div className="w-10 h-10 shrink-0 border border-[#c9a84c]/20 flex items-center justify-center bg-[#c9a84c]/5">
                    {d.icon}
                  </div>

                  <div>
                    <p className="text-[#c9a84c] text-[10px] uppercase tracking-[0.3em] mb-1">
                      {d.label}
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {d.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p className="text-[#c9a84c] text-[10px] uppercase tracking-[0.3em] mb-4">
                Follow Us
              </p>

              <div className="flex flex-wrap gap-3">
                {contact.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-[#c9a84c]/15 text-[#c9a84c]/50 hover:text-[#c9a84c] hover:border-[#c9a84c]/40 text-xs uppercase tracking-widest transition-colors"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="aspect-video bg-[#0d0d18] border border-white/5 overflow-hidden">
              <iframe
                title="Location"
                src="https://www.google.com/maps/embed?..."
                className="w-full h-full border-0"
              />
            </div>

          </div>

          {/* ================= BOTTOM (FORM) ================= */}
          {/* ================= BOTTOM (FORM) ================= */}
          <div className="w-full">

            <p className="text-[#c9a84c] text-xs uppercase tracking-[0.3em] mb-3 text-center">
              Write to Us
            </p>

            <h2 className="text-3xl font-black text-white mb-6 font-[Cinzel,serif] text-center">
              Send a Message
            </h2>

            <form className="space-y-5 w-full">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  className="w-full bg-[#0d0d18] border-white/10 text-white h-11"
                  placeholder="Name"
                />
                <Input
                  className="w-full bg-[#0d0d18] border-white/10 text-white h-11"
                  placeholder="Phone"
                />
              </div>

              <Input
                className="w-full bg-[#0d0d18] border-white/10 text-white h-11"
                placeholder="Email"
              />

              <Textarea
                className="w-full bg-[#0d0d18] border-white/10 text-white min-h-32"
                placeholder="Your Message"
              />

              <Button className="w-full bg-[#c9a84c] text-[#0a0a0f] py-4 uppercase">
                Send Message
              </Button>

            </form>

          </div>
        </div>
      </Section>
    </>
  );
}