"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import axios, { AxiosError } from "axios";

export type Me = {
  id: number;
  username: string;
  email: string;
  budget: number;
  totalCards: number;
  totalTeams: number;
  lastMatches: { id: number; rival: string; result: "victoria"|"derrota"|"empate"; score: string }[];
};

export function useMe() {
  const [data, setData] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get("/users/me");
        if (mounted) setData(res.data);
      } catch (e: unknown) {
        if (axios.isAxiosError(e)) {
          if (mounted) setError(e?.response?.data?.message || "Error cargando perfil");
        } else {
          if (mounted) setError("Error desconocido");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return { data, loading, error };
}
