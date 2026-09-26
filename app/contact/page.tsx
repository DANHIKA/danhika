"use client";

import { useState } from "react";
import { sendEmail } from "@/lib/api/email";
import LocationMap from "@/components/sections/location-map";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import StatusMark from "@/components/StatusMark";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formState.name || !formState.email || !formState.message) {
      setStatus("error");
      setError("Please fill out all fields");
      return;
    }

    setStatus("loading");

    const { success, error: apiError } = await sendEmail(formState);

    if (success) {
      setStatus("success");
      setFormState({
        name: "",
        email: "",
        message: "",
      });
    } else {
      setStatus("error");
      setError(apiError || "Failed to send message. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row">
      {/* Left side - Background visualization area */}
      <div className="lg:w-1/2 w-full relative min-h-[400px] lg:min-h-screen">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full overflow-hidden">
            {/* Map Background */}
            <LocationMap />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-background/40 dark:bg-background/60 pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Right side - Contact form */}
      <div className="lg:w-1/2 w-full flex items-center justify-center p-8 lg:p-16 bg-background">
        <div className="w-full max-w-md">
          {status === "success" ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                <StatusMark status="done" size={32} doneColor="currentColor" className="text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
              <p className="text-muted-foreground mb-6">
                Thank you for reaching out. I&apos;ll get back to you soon.
              </p>
              <Button onClick={() => setStatus("idle")} className="w-full">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="resize-none"
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm py-2">
                  <StatusMark status="failed" size={16} errorColor="currentColor" strike={false} />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-12"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <>
                    <StatusMark status="running" size={16} color="currentColor" className="mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} className="mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}