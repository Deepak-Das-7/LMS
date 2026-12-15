"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || message.trim().length < 5) {
      toast.error("Please complete all required fields");
      return;
    }
    setSubmitted(true);
    toast.success("Your message has been noted for our support team!");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-4 w-4 text-primary md:hidden" />
          Send us a message
        </CardTitle>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 md:p-6 text-center space-y-2">
            <CheckCircle2 className="mx-auto h-7 w-7 md:h-8 md:w-8 text-emerald-600" />
            <p className="font-semibold text-sm md:text-base">Thank you for reaching out!</p>
            <p className="text-xs md:text-sm text-muted-foreground">
              Your inquiry has been received. Our academic support desk will respond via email.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => setSubmitted(false)}
            >
              Send another inquiry
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-4">
            <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="c-name" className="text-xs md:text-sm">Full Name</Label>
                <Input
                  id="c-name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="c-email" className="text-xs md:text-sm">Email</Label>
                <Input
                  id="c-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="c-subj" className="text-xs md:text-sm">Subject</Label>
              <Input
                id="c-subj"
                placeholder="Class enrollment / Technical help"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="c-msg" className="text-xs md:text-sm">Message</Label>
              <Textarea
                id="c-msg"
                placeholder="How can we help you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="max-md:w-full">
              <Send className="h-4 w-4" />
              Send Message
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
