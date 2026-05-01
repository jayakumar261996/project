import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { siteData } from "../config/siteData";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionTitle } from "../components/common/Section";
import PrayerCard from "../components/cards/PrayerCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, ArrowLeft } from "lucide-react";

function PrayerRequestForm({ categoryId }: { categoryId: string }) {
  const category = siteData.prayer.categories.find((c) => c.id === categoryId);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", request: "" });

  if (!category) return <div className="text-white/40 text-center py-20">Category not found.</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6">
          <CheckCircle className="text-green-400" size={28} />
        </div>
        <h2 className="text-2xl font-black text-white font-[Cinzel,serif] mb-3">Prayer Request Received</h2>
        <p className="text-white/40 text-sm max-w-md mb-8">
          Our prayer team will lift your request before God. Trust that He hears and answers.
        </p>
        <Button asChild className="bg-[#c9a84c] hover:bg-[#f0d080] text-[#0a0a0f] font-bold text-xs tracking-widest uppercase rounded-none">
          <Link to="/prayer">Submit Another Request</Link>
        </Button>
      </div>
    );
  }

  return (
    <Section className="bg-[var(--bg)]">
  <div className="max-w-2xl mx-auto flex flex-col gap-8">

    {/* Back Link */}
    <Link
      to="/prayer"
      className="inline-flex items-center gap-2 text-[rgba(var(--accent-rgb),0.6)] hover:text-[var(--accent)] text-xs tracking-widest uppercase transition-colors"
    >
      <ArrowLeft size={14} /> Back to categories
    </Link>

    {/* Header */}
    <div className="flex items-center gap-4">
      <span className="text-4xl shrink-0">{category.icon}</span>

      <div>
        <h2 className="text-2xl font-black text-white font-[Cinzel,serif] leading-tight">
          {category.title}
        </h2>
        <p className="text-white/50 text-sm mt-1 max-w-md">
          {category.description}
        </p>
      </div>
    </div>

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-white/50 text-xs tracking-widest uppercase">
            Full Name
          </Label>
          <Input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-[var(--surface)] border-white/10 text-white placeholder:text-white/20 focus:border-[rgba(var(--accent-rgb),0.5)] rounded-none h-11"
            placeholder="Your name"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-white/50 text-xs tracking-widest uppercase">
            Phone
          </Label>
          <Input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-[var(--surface)] border-white/10 text-white placeholder:text-white/20 focus:border-[rgba(var(--accent-rgb),0.5)] rounded-none h-11"
            placeholder="+91 ..."
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label className="text-white/50 text-xs tracking-widest uppercase">
          Email
        </Label>
        <Input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full bg-[var(--surface)] border-white/10 text-white placeholder:text-white/20 focus:border-[rgba(var(--accent-rgb),0.5)] rounded-none h-11"
          placeholder="your@email.com"
        />
      </div>

      {/* Textarea */}
      <div className="space-y-2">
        <Label className="text-white/50 text-xs tracking-widest uppercase">
          Prayer Request
        </Label>
        <Textarea
          required
          value={form.request}
          onChange={(e) => setForm({ ...form, request: e.target.value })}
          className="w-full bg-[var(--surface)] border-white/10 text-white placeholder:text-white/20 focus:border-[rgba(var(--accent-rgb),0.5)] rounded-none min-h-32 resize-none"
          placeholder="Share your prayer request in detail..."
        />
      </div>

      {/* Button */}
      <Button
        type="submit"
        className="w-full bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--bg)] font-bold text-xs tracking-widest uppercase py-4 rounded-none"
      >
        Submit Prayer Request
      </Button>
    </form>

    {/* Footer Text */}
    <p className="text-white/20 text-xs text-center italic">
      {siteData.prayer.promise}
    </p>
  </div>
</Section>
  );
}

export function PrayerDetail() {
  const { id } = useParams<{ id: string }>();
  const { prayer } = siteData;
  return (
    <>
      <PageHeader
        title={prayer.hero.title}
        subtitle={prayer.hero.subtitle}
        backgroundImage={prayer.hero.backgroundImage}
      />
      <PrayerRequestForm categoryId={id || ""} />
    </>
  );
}

export default function Prayer() {
  const { prayer } = siteData;

  return (
    <>
      <PageHeader
        title={prayer.hero.title}
        subtitle={prayer.hero.subtitle}
        backgroundImage={prayer.hero.backgroundImage}
      />

      {/* Promise banner */}
      <section className="bg-[#07070c] border-b border-[#c9a84c]/10 py-8 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#c9a84c]/70 text-sm italic leading-relaxed">{prayer.promise}</p>
        </div>
      </section>

      {/* Categories */}
      <Section className="bg-[#0a0a0f]">
        <SectionTitle
          label="Prayer Categories"
          title="How Can We Pray For You?"
          subtitle="Select a category below and share your request. Our dedicated prayer team intercedes daily."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {prayer.categories.map((cat) => (
            <PrayerCard key={cat.id} {...cat} />
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section className="bg-[#07070c]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {[
            { value: "24/7", label: "Intercessory Prayer" },
            { value: "1000s", label: "Requests Answered Monthly" },
            { value: "100%", label: "Confidential & Personal" },
          ].map((s) => (
            <div key={s.label} className="py-10 text-center border border-white/5 bg-[#0d0d18]">
              <p className="text-3xl font-black text-[#c9a84c] font-[Cinzel,serif] mb-2">{s.value}</p>
              <p className="text-white/30 text-xs tracking-widest uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}