import { useState, useTransition } from "react";
import { MessageSquareHeart, X, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { BETA_FEEDBACK_CONFIG } from "@/config/betaFeedback";
import { getApiBaseUrl } from "@/lib/api";
import { useShop } from "@/lib/shop-store";

export function BetaFeedbackWidget() {
  const { user } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [testerLocation, setTesterLocation] = useState("");
  const [testerName, setTesterName] = useState(user?.name || "");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [, startTransition] = useTransition();

  // If beta feature is turned off in config, do not render anything
  if (!BETA_FEEDBACK_CONFIG.enabled) {
    return null;
  }

  const maxLength = BETA_FEEDBACK_CONFIG.maxMessageLength;
  const charsLeft = maxLength - message.length;
  const isTooLong = message.length > maxLength;
  const isEmpty = !message.trim();

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    // Hard limit at 100 characters
    if (val.length <= maxLength) {
      setMessage(val);
      if (status === "error") setStatus("idle");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isEmpty) {
      setStatus("error");
      setErrorMessage("Please enter your feedback before submitting.");
      return;
    }

    if (isTooLong) {
      setStatus("error");
      setErrorMessage(`Feedback cannot exceed ${maxLength} characters.`);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const baseUrl = getApiBaseUrl();
      const payload = {
        message: message.trim(),
        name: testerName.trim() || user?.name || "Anonymous Tester",
        location: testerLocation.trim() || undefined,
        email: user?.email || undefined,
      };

      const res = await fetch(`${baseUrl}/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setStatus("success");
        startTransition(() => {
          setMessage("");
          setTesterLocation("");
        });
      } else {
        setStatus("error");
        setErrorMessage(data?.message || "Failed to submit feedback. Please try again.");
      }
    } catch (err: any) {
      console.error("[BetaFeedback] Submission error:", err);
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setMessage("");
    setErrorMessage("");
  };

  return (
    <aside aria-label="Beta Feedback Widget" className="fixed bottom-5 left-5 z-40">
      {/* Floating Toggle Button */}
      {!isOpen ? (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            if (status === "success") setStatus("idle");
          }}
          className="group flex items-center gap-2 rounded-full border border-emerald-800/20 bg-emerald-900/95 px-4 py-2.5 text-xs font-semibold text-emerald-50 shadow-lg backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-emerald-900 hover:shadow-xl active:scale-95 sm:text-sm"
          aria-expanded={isOpen}
          title="Share your beta testing feedback"
        >
          <MessageSquareHeart className="h-4 w-4 text-amber-400 transition-transform group-hover:rotate-12" />
          <span>Beta Feedback</span>
          <span className="rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
            100 chars
          </span>
        </button>
      ) : (
        /* Expandable Feedback Box */
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="feedback-dialog-title"
          className="relative w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-2xl backdrop-blur-md transition-all duration-200 animate-in fade-in slide-in-from-bottom-2 sm:p-5"
        >
          {/* Header */}
          <div className="mb-3 flex items-start justify-between border-b border-stone-100 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                <MessageSquareHeart className="h-4 w-4" />
              </div>
              <div>
                <h3 id="feedback-dialog-title" className="font-display text-base font-semibold text-stone-900 leading-tight">
                  Website Experience
                </h3>
                <p className="text-[11px] text-stone-500">Beta Testing Feedback</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700"
              aria-label="Close feedback form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {status === "success" ? (
            /* Success State */
            <div className="py-4 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h4 className="font-display text-base font-semibold text-stone-900">
                Thank You!
              </h4>
              <p className="mt-1 text-xs text-stone-600">
                Your feedback has been received and will help us refine the Handicraft House experience.
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-50"
                >
                  Send Another
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl bg-emerald-800 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-900"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Submission Form */
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Optional Location/Name for tester identification */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="tester-name" className="sr-only">Your Name (optional)</label>
                  <input
                    id="tester-name"
                    type="text"
                    placeholder="Your Name (optional)"
                    value={testerName}
                    onChange={(e) => setTesterName(e.target.value)}
                    maxLength={50}
                    className="w-full rounded-lg border border-stone-200 bg-stone-50/60 px-2.5 py-1.5 text-xs text-stone-800 placeholder-stone-400 transition focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="tester-location" className="sr-only">Location (e.g. Gujarat)</label>
                  <input
                    id="tester-location"
                    type="text"
                    placeholder="Location (e.g. Gujarat)"
                    value={testerLocation}
                    onChange={(e) => setTesterLocation(e.target.value)}
                    maxLength={50}
                    className="w-full rounded-lg border border-stone-200 bg-stone-50/60 px-2.5 py-1.5 text-xs text-stone-800 placeholder-stone-400 transition focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Feedback Textarea */}
              <div className="relative">
                <label htmlFor="feedback-message" className="sr-only">Feedback message</label>
                <textarea
                  id="feedback-message"
                  value={message}
                  onChange={handleMessageChange}
                  maxLength={maxLength}
                  rows={3}
                  disabled={status === "submitting"}
                  placeholder={BETA_FEEDBACK_CONFIG.placeholder}
                  className="w-full resize-none rounded-xl border border-stone-200 bg-white p-2.5 text-xs text-stone-900 placeholder-stone-400 shadow-inner transition focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700 disabled:opacity-50"
                  required
                />

                {/* Live Character Counter */}
                <div className="mt-1 flex items-center justify-between text-[11px]">
                  <span className="text-stone-400">Max 100 characters</span>
                  <span
                    className={`font-mono font-medium ${
                      charsLeft <= 10
                        ? "text-amber-600 font-bold"
                        : "text-stone-500"
                    }`}
                  >
                    {message.length}/{maxLength}
                  </span>
                </div>
              </div>

              {/* Error Message */}
              {status === "error" && errorMessage && (
                <div className="flex items-center gap-1.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-[11px] text-rose-700 animate-in fade-in">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-stone-400">
                  Visible to admins only
                </span>
                <button
                  type="submit"
                  disabled={isEmpty || isTooLong || status === "submitting"}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white shadow transition-all hover:bg-emerald-900 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3 w-3" />
                      <span>Submit</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </aside>
  );
}

