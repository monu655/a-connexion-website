"use client";
import { site } from "./site";
export default function SiteSync({ values }: { values: Record<string, string> }) { Object.assign(site, values); return null; }
