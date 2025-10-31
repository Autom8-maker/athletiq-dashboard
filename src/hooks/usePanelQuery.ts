import { useCallback, useEffect, useMemo, useState } from "react";

function getPanelFromLocation(): string | null {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("panel");
  return raw && raw.trim().length ? raw : null;
}

export function usePanelQuery() {
  const [panel, setPanelState] = useState<string | null>(() => getPanelFromLocation());

  // Keep local state in sync with URL (including Back/Forward)
  useEffect(() => {
    const onPopState = () => setPanelState(getPanelFromLocation());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setPanel = useCallback((next: string | null, { replace = false }: { replace?: boolean } = {}) => {
    const url = new URL(window.location.href);
    const params = url.searchParams;

    if (next) {
      params.set("panel", next);
    } else {
      params.delete("panel");
    }
    url.search = params.toString();

    if (replace) {
      window.history.replaceState({}, "", url.toString());
    } else {
      window.history.pushState({}, "", url.toString());
    }
    setPanelState(next);
  }, []);

  const isOpen = useMemo(() => panel !== null, [panel]);

  return { panel, isOpen, setPanel };
}
