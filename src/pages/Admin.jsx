import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Loader2,
  Check,
  X,
  Search,
  Users,
  FolderKanban,
  Clock,
} from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import Layout from "@/components/Layout";
import { AREAS, areaMeta } from "@/lib/appData";
import {
  formatEsDate,
  isAdminUser,
  isPublicProject,
  moderationStatus,
  MODERATION,
} from "@/lib/moderation";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const TABS = [
  { id: "pending", labelKey: "admin.tabs.pending", icon: Clock },
  { id: "projects", labelKey: "admin.tabs.projects", icon: FolderKanban },
  { id: "users", labelKey: "admin.tabs.users", icon: Users },
];

export default function Admin() {
  const { user, isAuthenticated, isLoadingAuth } = useAuth();
  const [tab, setTab] = useState("pending");
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [rejecting, setRejecting] = useState(null);
  const [rejectNote, setRejectNote] = useState("");

  const [projectQuery, setProjectQuery] = useState("");
  const [projectFrom, setProjectFrom] = useState("");
  const [projectTo, setProjectTo] = useState("");
  const [projectArea, setProjectArea] = useState("todas");
  const [projectMod, setProjectMod] = useState("todas");

  const [userQuery, setUserQuery] = useState("");
  const [userFrom, setUserFrom] = useState("");
  const [userTo, setUserTo] = useState("");

  async function load() {
    setError("");
    try {
      const ps = await base44.entities.Project.list("-created_date", 500);
      setProjects(ps);
    } catch (err) {
      setError(err?.message || t("admin.errors.loadProjects"));
    }
    try {
      const us = await base44.admin.listUsers();
      setUsers(us);
    } catch (err) {
      setError(
        (prev) =>
          prev ||
          err?.message ||
          t("admin.errors.loadUsers")
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isAdminUser(user)) return;
    load();
  }, [user]);

  const pending = useMemo(
    () => projects.filter((p) => moderationStatus(p) === MODERATION.PENDING),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const q = projectQuery.trim().toLowerCase();
      if (q) {
        const hay = `${p.title || ""} ${p.neighborhood || ""} ${p.location || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (projectArea !== "todas" && p.area !== projectArea) return false;
      if (projectMod !== "todas" && moderationStatus(p) !== projectMod) return false;
      const created = p.created_date || p.created_at;
      if (projectFrom && created && created.slice(0, 10) < projectFrom) return false;
      if (projectTo && created && created.slice(0, 10) > projectTo) return false;
      return true;
    });
  }, [projects, projectQuery, projectFrom, projectTo, projectArea, projectMod]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = userQuery.trim().toLowerCase();
      if (q) {
        const hay = `${u.full_name || ""} ${u.email || ""} ${u.neighborhood || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      const created = u.created_at;
      if (userFrom && created && String(created).slice(0, 10) < userFrom) return false;
      if (userTo && created && String(created).slice(0, 10) > userTo) return false;
      return true;
    });
  }, [users, userQuery, userFrom, userTo]);

  async function setModeration(project, status, note = "") {
    setBusyId(project.id);
    try {
      const updated = await base44.entities.Project.update(project.id, {
        moderation_status: status,
        moderation_note: note,
      });
      setProjects((prev) => prev.map((p) => (p.id === project.id ? { ...p, ...updated } : p)));
    } catch (err) {
      setError(err?.message || t("admin.errors.updateProject"));
    } finally {
      setBusyId(null);
    }
  }

  async function confirmReject() {
    if (!rejecting) return;
    await setModeration(rejecting, MODERATION.REJECTED, rejectNote.trim());
    setRejecting(null);
    setRejectNote("");
  }

  if (isLoadingAuth) {
    return (
      <Layout>
        <div className="grid place-items-center py-24 text-muted-foreground">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated || !isAdminUser(user)) {
    return <Navigate to="/" replace />;
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-2 mb-1.5 text-accent">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">{t("admin.badge")}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-2">{t("admin.title")}</h1>
          <p className="text-muted-foreground max-w-2xl mb-8">
            {t("admin.description")}          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          <StatCard label={t("admin.stats.pending")} value={pending.length} />
          <StatCard label={t("admin.stats.published")} value={projects.filter(isPublicProject).length} />
          <StatCard label={t("admin.stats.people")} value={users.length} />
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-muted mb-6">
          {TABS.map((tabItem) => {
            const Icon = tabItem.icon;
            const count = tabItem.id === "pending" ? pending.length : tabItem.id === "users" ? users.length : projects.length;
            return (
              <button
                key={tabItem.id}
                onClick={() => setTab(tabItem.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md text-sm font-medium transition-all",
                  tab === tabItem.id ? "bg-background text-foreground shadow" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {t(tabItem.labelKey)}
                <span className={cn("text-xs", tab === tabItem.id ? "text-accent" : "text-muted-foreground/70")}>{count}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <p className="mb-4 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        {loading ? (
          <div className="grid place-items-center py-16 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : tab === "pending" ? (
          pending.length === 0 ? (
            <Empty text={t("admin.empty.pending")} />
          ) : (
            <ProjectTable
              projects={pending}
              users={users}
              busyId={busyId}
              onApprove={(p) => setModeration(p, MODERATION.APPROVED)}
              onReject={(p) => {
                setRejectNote("");
                setRejecting(p);
              }}
            />
          )
        ) : tab === "projects" ? (
          <>
            <div className="flex flex-col gap-3 mb-4">
              <SearchRow
                value={projectQuery}
                onChange={setProjectQuery}
                placeholder={t("admin.filters.searchProjects")}
              />
              <div className="flex flex-wrap gap-2">
                <DateInput label={t("admin.filters.from")} value={projectFrom} onChange={setProjectFrom} />
                <DateInput label={t("admin.filters.to")} value={projectTo} onChange={setProjectTo} />
                <select
                  value={projectArea}
                  onChange={(e) => setProjectArea(e.target.value)}
                  className="px-3 py-2 rounded-md border border-border bg-background text-sm"
                >
                  <option value="todas">{t("admin.filters.allAreas")}</option>
                  {Object.entries(AREAS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <select
                  value={projectMod}
                  onChange={(e) => setProjectMod(e.target.value)}
                  className="px-3 py-2 rounded-md border border-border bg-background text-sm"
                >
                  <option value="todas">{t("admin.filters.anyStatus")}</option>
                  <option value="pending">{t("admin.moderation.pending")}</option>
                  <option value="approved">{t("admin.moderation.approved")}</option>
                  <option value="rejected">{t("admin.moderation.rejected")}</option>
                </select>
              </div>
            </div>
            {filteredProjects.length === 0 ? (
              <Empty text={t("admin.empty.projects")} />
            ) : (
              <ProjectTable
                projects={filteredProjects}
                users={users}
                busyId={busyId}
                onApprove={(p) => setModeration(p, MODERATION.APPROVED)}
                onReject={(p) => {
                  setRejectNote("");
                  setRejecting(p);
                }}
              />
            )}
          </>
        ) : (
          <>
            <div className="flex flex-col gap-3 mb-4">
              <SearchRow
                value={userQuery}
                onChange={setUserQuery}
                placeholder={t("admin.filters.searchUsers")}
              />
              <div className="flex flex-wrap gap-2">
                <DateInput label={t("admin.filters.signedUpFrom")} value={userFrom} onChange={setUserFrom} />
                <DateInput label={t("admin.filters.to")} value={userTo} onChange={setUserTo} />
              </div>
            </div>
            {filteredUsers.length === 0 ? (
              <Empty text={t("admin.empty.users")} />
            ) : (
              <div className="overflow-x-auto rounded-md border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="text-left text-xs text-muted-foreground border-b border-border">
                    <tr>
                      <th className="px-4 py-3 font-medium">{t("admin.usersTable.name")}</th>
                      <th className="px-4 py-3 font-medium">{t("admin.usersTable.email")}</th>
                      <th className="px-4 py-3 font-medium">{t("admin.usersTable.neighborhood")}</th>
                      <th className="px-4 py-3 font-medium">{t("admin.usersTable.signedUp")}</th>
                      <th className="px-4 py-3 font-medium">{t("admin.usersTable.lastAccess")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="border-b border-border/70 last:border-0">
                        <td className="px-4 py-3">
                          <Link to={`/usuarios/${u.id}`} className="font-medium hover:text-accent">
                            {u.full_name || t("admin.usersTable.noName")}
                          </Link>
                          {u.is_admin && (
                            <span className="ml-2 text-[0.65rem] uppercase tracking-wide text-accent">{t("admin.usersTable.adminBadge")}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{u.email || t("common.emptyValue")}</td>
                        <td className="px-4 py-3 text-muted-foreground">{u.neighborhood || t("common.emptyValue")}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{formatEsDate(u.created_at)}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{formatEsDate(u.last_sign_in_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      <Dialog open={!!rejecting} onOpenChange={(open) => !open && setRejecting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.rejectDialog.title")}</DialogTitle>
            <DialogDescription>
              {t("admin.rejectDialog.description", { title: rejecting?.title })}            </DialogDescription>
          </DialogHeader>
          <textarea
            value={rejectNote}
            onChange={(e) => setRejectNote(e.target.value)}
            rows={3}
            placeholder={t("admin.rejectDialog.notePlaceholder")}
            className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm"
          />
          <DialogFooter>
            <button
              type="button"
              onClick={() => setRejecting(null)}
              className="px-4 py-2 rounded-md text-sm border border-border"
            >
              {t("admin.rejectDialog.cancel")}            </button>
            <button
              type="button"
              onClick={confirmReject}
              className="px-4 py-2 rounded-md text-sm bg-destructive text-destructive-foreground"
            >
              {t("admin.rejectDialog.confirm")}            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-md border border-border bg-card px-4 py-3">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="font-heading text-2xl font-semibold">{value}</p>
    </div>
  );
}

function SearchRow({ value, onChange, placeholder }) {
  return (
    <label className="relative block">
      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2.5 rounded-md border border-border bg-background text-sm"
      />
    </label>
  );
}

function DateInput({ label, value, onChange }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      {label}
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 rounded-md border border-border bg-background text-sm text-foreground"
      />
    </label>
  );
}

function Empty({ text }) {
  return <p className="text-sm text-muted-foreground py-12 text-center">{text}</p>;
}

function ModBadge({ project }) {
  const status = moderationStatus(project);
  const map = {
    pending: t("admin.moderation.pending"),
    approved: t("admin.moderation.approved"),
    rejected: t("admin.moderation.rejected"),
  };
  return (
    <span
      className={cn(
        "inline-flex px-2 py-0.5 rounded-full text-[0.7rem] font-medium",
        status === "pending" && "bg-amber-100 text-amber-800",
        status === "approved" && "bg-emerald-100 text-emerald-800",
        status === "rejected" && "bg-rose-100 text-rose-800"
      )}
    >
      {map[status] || status}
    </span>
  );
}

function ProjectTable({ projects, users, busyId, onApprove, onReject }) {
  const byId = useMemo(() => Object.fromEntries(users.map((u) => [u.id, u])), [users]);

  return (
    <div className="overflow-x-auto rounded-md border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="text-left text-xs text-muted-foreground border-b border-border">
          <tr>
            <th className="px-4 py-3 font-medium">{t("admin.projectsTable.project")}</th>
            <th className="px-4 py-3 font-medium">{t("admin.projectsTable.area")}</th>
            <th className="px-4 py-3 font-medium">{t("admin.projectsTable.author")}</th>
            <th className="px-4 py-3 font-medium">{t("admin.projectsTable.date")}</th>
            <th className="px-4 py-3 font-medium">{t("admin.projectsTable.status")}</th>
            <th className="px-4 py-3 font-medium">{t("admin.projectsTable.actions")}</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => {
            const author = byId[p.created_by_id || p.created_by];
            const area = areaMeta(p.area);
            const status = moderationStatus(p);
            const busy = busyId === p.id;
            return (
              <tr key={p.id} className="border-b border-border/70 last:border-0 align-top">
                <td className="px-4 py-3">
                  <Link to={`/proyectos/${p.id}`} className="font-medium hover:text-accent line-clamp-2">
                    {p.title}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.neighborhood || p.location || t("common.emptyValue")}</p>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{area.label}</td>
                <td className="px-4 py-3">
                  {author ? (
                    <Link to={`/usuarios/${author.id}`} className="hover:text-accent">
                      {author.full_name || author.email}
                    </Link>
                  ) : (
                    <span className="text-muted-foreground">{t("common.emptyValue")}</span>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{formatEsDate(p.created_date || p.created_at)}</td>
                <td className="px-4 py-3">
                  <ModBadge project={p} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {status !== MODERATION.APPROVED && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onApprove(p)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-primary text-primary-foreground disabled:opacity-50"
                      >
                        {busy ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                        {t("admin.projectsTable.approve")}                      </button>
                    )}
                    {status !== MODERATION.REJECTED && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onReject(p)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-border hover:border-destructive/40 disabled:opacity-50"
                      >
                        <X className="w-3 h-3" /> {t("admin.projectsTable.reject")}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
