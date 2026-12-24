"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { SEASONS, seasonOn, type Season, type SeasonConfigs, type SeasonId } from "@/lib/seasons";

const CONFIG_KEY = "msthu_seasons_v1";
/** Dịp người dùng đã tắt, lưu theo từng dịp nên tắt Noel không làm mất Tết. */
const HIDDEN_KEY = "msthu_season_hidden_v1";
const PREVIEW_KEY = "msthu_season_preview";
const CHANGED = "msthu-season-changed";

export function readSeasonConfigs(): SeasonConfigs {
  try {
    return (JSON.parse(localStorage.getItem(CONFIG_KEY) || "{}") as SeasonConfigs) || {};
  } catch {
    return {};
  }
}

export function saveSeasonConfigs(configs: SeasonConfigs) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(configs));
  window.dispatchEvent(new Event(CHANGED));
}

/** Xem thử một dịp trong tab này; null để thôi xem thử. */
export function previewSeason(id: SeasonId | null) {
  if (id) sessionStorage.setItem(PREVIEW_KEY, id);
  else sessionStorage.removeItem(PREVIEW_KEY);
  window.dispatchEvent(new Event(CHANGED));
}

export function useSeason() {
  const [state, setState] = useState<{ current: Season | null; hidden: boolean; previewing: boolean }>({
    current: null,
    hidden: false,
    previewing: false,
  });

  const refresh = useCallback(() => {
    const preview = SEASONS.find((s) => s.id === sessionStorage.getItem(PREVIEW_KEY));
    const current = preview ?? seasonOn(new Date(), readSeasonConfigs());
    setState({
      current,
      hidden: !preview && !!current && localStorage.getItem(HIDDEN_KEY) === current.id,
      previewing: !!preview,
    });
  }, []);

  // Đặt trước khi vẽ để không nháy màu cũ lúc mở trang; quay lại tab thì xem lại ngày
  useLayoutEffect(() => {
    refresh();
    window.addEventListener(CHANGED, refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener(CHANGED, refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [refresh]);

  const season = state.hidden ? null : state.current;
  useLayoutEffect(() => {
    if (season) document.documentElement.dataset.season = season.id;
    else delete document.documentElement.dataset.season;
  }, [season]);

  /** Đang xem thử thì thôi xem thử, còn lại thì tắt hoặc bật dịp hiện tại. */
  const toggle = () => {
    if (state.previewing) return previewSeason(null);
    if (!state.current) return;
    if (state.hidden) localStorage.removeItem(HIDDEN_KEY);
    else localStorage.setItem(HIDDEN_KEY, state.current.id);
    refresh();
  };

  return { ...state, season, toggle };
}
