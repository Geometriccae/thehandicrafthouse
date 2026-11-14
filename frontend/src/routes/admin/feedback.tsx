import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import {
  MessageSquareHeart,
  Trash2,
  Search,
  MapPin,
  Calendar,
  Clock,
  UserCheck,
  RefreshCw,
  AlertCircle,
  Inbox,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { AdminKpiCard, AdminPageHeader } from "@/components/admin/AdminUi";
import { getApiBaseUrl, getAdminAuthHeaders, PRODUCTION_API_URL } from "@/lib/api";
import { formatDate } from "@/lib/admin/format";

export const Route = createFileRoute("/admin/feedback")({
  head: () => ({ meta: [{ title: "Beta Feedback — Admin" }] }),
  component: AdminFeedbackPage,
});

export interface FeedbackItem {
  _id: string;
  message: string;
  testerName?: string;
  testerLocation?: string;
  testerEmail?: string;
  deviceInfo?: string;
  createdAt: string;
  updatedAt: string;
}

function AdminFeedbackPage() {
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const baseUrl = getApiBaseUrl();
      let res = await fetch(`${baseUrl}/feedback`, {
        headers: getAdminAuthHeaders(),
      }).catch(() => null);

      // Fallback to production API if running locally and local proxy is not available
      if (
        (!res || !res.ok) &&
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ) {
        res = await fetch(`${PRODUCTION_API_URL}/feedback`, {
          headers: getAdminAuthHeaders(),
        }).catch(() => null);
      }

      if (res && res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          // Sort latest first
          const sorted = json.data.sort(
            (a: FeedbackItem, b: FeedbackItem) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          setFeedbackList(sorted);
        }
      } else if (res?.status === 401 || res?.status === 403) {
        toast.error("Unauthorized: Admin credentials required.");
      } else {
        toast.error("Could not load feedback from server.");
      }
    } catch (err: any) {
      console.error("[AdminFeedback] Failed to fetch feedback:", err);
      toast.error("Error connecting to feedback server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchFeedback();
  }, []);

  const handleDelete = async (id: string, name?: string) => {
    if (!confirm(`Are you sure you want to permanently delete this feedback entry?`)) {
      return;
    }

    setDeletingId(id);
    try {
      const baseUrl = getApiBaseUrl();
      let res = await fetch(`${baseUrl}/feedback/${id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      }).catch(() => null);

      if (
        (!res || !res.ok) &&
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ) {
        res = await fetch(`${PRODUCTION_API_URL}/feedback/${id}`, {
          method: "DELETE",
          headers: getAdminAuthHeaders(),
        }).catch(() => null);
      }

      if (res && res.ok) {
        setFeedbackList((prev) => prev.filter((item) => item._id !== id));
        toast.success("Feedback entry deleted successfully.");
      } else {
        toast.error("Failed to delete feedback record.");
      }
    } catch (err) {
      console.error("[AdminFeedback] Error deleting:", err);
      toast.error("Network error while deleting feedback.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return feedbackList;
    const q = search.toLowerCase();
    return feedbackList.filter(
      (item) =>
        item.message.toLowerCase().includes(q) ||
        (item.testerName && item.testerName.toLowerCase().includes(q)) ||
        (item.testerLocation && item.testerLocation.toLowerCase().includes(q))
    );
  }, [feedbackList, search]);

  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const todayCount = feedbackList.filter(
      (item) => new Date(item.createdAt).toDateString() === today
    ).length;
    const withLocation = feedbackList.filter((item) => item.testerLocation).length;

    return {
      total: feedbackList.length,
      today: todayCount,
      withLocation,
    };
  }, [feedbackList]);

  return (
    <div className="admin-fade-in space-y-6">
      <AdminPageHeader
        title="Beta Testing Feedback"
        description="Review website experience feedback submitted by beta testers and relatives"
        actions={
          <button
            type="button"
            onClick={fetchFeedback}
            disabled={loading}
            className="admin-btn admin-btn-ghost flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        }
      />

      {/* KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        <AdminKpiCard
          label="Total Beta Feedback"
          value={stats.total}
          hint="From all tester locations"
        />
        <AdminKpiCard
          label="Received Today"
          value={stats.today}
          tone="gold"
          hint="Past 24 hours"
        />
        <AdminKpiCard
          label="Location Tagged"
          value={stats.withLocation}
          tone="good"
          hint="e.g. Gujarat, Australia"
        />
      </div>

      {/* Search Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search feedback by message, tester name, or location..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50/50 py-2 pl-9 pr-4 text-xs font-medium text-stone-800 placeholder-stone-400 transition focus:border-emerald-700 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <span>Latest feedback appears first</span>
        </div>
      </div>

      {/* Feedback Feed */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl border border-[var(--admin-border)] bg-white/60 p-5"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/50 py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
            <Inbox className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-semibold text-stone-800">
            {search ? "No matching feedback found" : "No feedback submitted yet"}
          </h3>
          <p className="mt-1 max-w-sm text-xs text-stone-500">
            {search
              ? "Try adjusting your search query or clear the filter."
              : "Feedback submitted by beta testers using the customer-side widget will appear here automatically."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const dateObj = new Date(item.createdAt);
            const formattedTime = dateObj.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });
            const formattedDate = formatDate(item.createdAt);

            return (
              <div
                key={item._id}
                className="group relative rounded-2xl border border-[var(--admin-border)] bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  {/* Left: Message & Meta */}
                  <div className="min-w-0 flex-1 space-y-2">
                    {/* Tester Tag & Timestamp */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-800 border border-emerald-800/10">
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>{item.testerName || "Anonymous Tester"}</span>
                      </span>

                      {item.testerLocation && (
                        <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-medium text-amber-800 border border-amber-800/10">
                          <MapPin className="h-3 w-3" />
                          <span>{item.testerLocation}</span>
                        </span>
                      )}

                      <span className="flex items-center gap-1 text-[11px] text-stone-400">
                        <Calendar className="h-3 w-3" />
                        <span>{formattedDate}</span>
                        <Clock className="ml-1 h-3 w-3" />
                        <span>{formattedTime}</span>
                      </span>
                    </div>

                    {/* Feedback Content */}
                    <div className="rounded-xl bg-stone-50/70 p-3.5 border border-stone-100">
                      <p className="text-sm font-medium leading-relaxed text-stone-800">
                        “{item.message}”
                      </p>
                    </div>

                    {/* Character length pill */}
                    <div className="flex items-center gap-3 text-[11px] text-stone-400">
                      <span>Length: {item.message.length}/100 characters</span>
                      {item.deviceInfo && (
                        <span className="truncate max-w-xs" title={item.deviceInfo}>
                          Device: {item.deviceInfo.slice(0, 45)}...
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: Delete Button */}
                  <div className="sm:pl-4">
                    <button
                      type="button"
                      disabled={deletingId === item._id}
                      onClick={() => handleDelete(item._id, item.testerName)}
                      className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 hover:text-rose-800 active:scale-95 disabled:opacity-50"
                      title="Permanently delete feedback record"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

