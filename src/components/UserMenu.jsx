import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import UserAvatar from "@/components/UserAvatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { User as UserIcon, LogOut, Shield } from "lucide-react";
import { isAdminUser } from "@/lib/moderation";
import { t } from "@/lib/i18n";

function goToLogin(navigate) {
  navigate(
    "/login?returnTo=" + encodeURIComponent(window.location.pathname + window.location.search)
  );
}

export default function UserMenu() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={() => goToLogin(navigate)}
        aria-label={t("userMenu.loginAria")}
        className="inline-flex items-center gap-2 rounded-full pl-1 pr-1 sm:pr-2.5 py-1 bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors duration-300"
      >
        <span className="grid place-items-center w-8 h-8 rounded-full border border-primary-foreground/40 bg-primary-foreground/5 text-primary-foreground shrink-0">
          <UserIcon className="w-4 h-4" aria-hidden="true" />
        </span>
        <span className="hidden sm:block text-sm font-medium text-primary-foreground">
          {t("userMenu.login")}
        </span>
      </button>
    );
  }

  const displayName = user?.full_name || user?.email || t("userMenu.defaultName");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t("userMenu.accountAria")}
          className="inline-flex items-center gap-2 rounded-full pl-1 pr-1 sm:pr-2.5 py-1 bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors duration-300"
        >
          <UserAvatar profile={user} name={displayName} size="sm" />
          <span className="hidden sm:block max-w-[120px] truncate text-sm font-medium text-primary-foreground">
            {displayName}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="truncate">{user?.email}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate("/perfil")} className="cursor-pointer">
          <UserIcon className="w-4 h-4 mr-2" />
          {t("userMenu.profile")}
        </DropdownMenuItem>
        {isAdminUser(user) && (
          <DropdownMenuItem onClick={() => navigate("/admin")} className="cursor-pointer">
            <Shield className="w-4 h-4 mr-2" />
            {t("userMenu.admin")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={() => logout()} className="cursor-pointer text-destructive focus:text-destructive">
          <LogOut className="w-4 h-4 mr-2" />
          {t("userMenu.logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
