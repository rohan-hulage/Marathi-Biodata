import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { findTemplate } from "../data/templates";
import type { TemplateId } from "../data/templates";

// Two pages: home at "/" and the form at "/?design=<template id>". The query
// string keeps links and refresh working on any host without rewrite rules.
export const HOME_URL = "/";
export const TEMPLATES_URL = "/#templates";
export const formUrl = (id: TemplateId) => `/?design=${id}`;

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
};

/** The design being edited, or undefined on the home page. */
export const useRouteTemplate = () => {
  const search = useSyncExternalStore(subscribe, () => window.location.search);
  return findTemplate(new URLSearchParams(search).get("design"));
};

export const navigate = (url: string) => {
  const current = window.location;
  if (url !== current.pathname + current.search + current.hash) {
    window.history.pushState(null, "", url);
  }
  // Render the new page first, so there is something to scroll to
  flushSync(() => listeners.forEach((listener) => listener()));

  const target = document.getElementById(window.location.hash.slice(1));
  if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
};
