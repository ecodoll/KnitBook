"use client";

import { useMemo, useState } from "react";
import {
  KNITTING_ABBREVIATIONS,
  type AbbreviationEntry,
} from "@/lib/knitbook/tools-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CATEGORY_LABELS: Record<AbbreviationEntry["category"], string> = {
  basic: "기초",
  increase: "코 늘리기",
  decrease: "코 줄이기",
  technique: "기법",
  crochet: "코바늘",
};

/**
 * 영문 뜨개 도안 약어를 검색하고 카테고리별로 필터링한다.
 */
const AbbreviationDictionary = () => {
  const [category, setCategory] = useState<"all" | AbbreviationEntry["category"]>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return KNITTING_ABBREVIATIONS.filter((item) => {
      if (category !== "all" && item.category !== category) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return `${item.abbr} ${item.english} ${item.korean} ${item.note}`
        .toLowerCase()
        .includes(normalized);
    });
  }, [category, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          variant={category === "all" ? "default" : "outline"}
          onClick={() => setCategory("all")}
        >
          전체
        </Button>
        {(Object.keys(CATEGORY_LABELS) as AbbreviationEntry["category"][]).map(
          (key) => (
            <Button
              key={key}
              type="button"
              size="sm"
              variant={category === key ? "default" : "outline"}
              onClick={() => setCategory(key)}
            >
              {CATEGORY_LABELS[key]}
            </Button>
          )
        )}
      </div>

      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="약어 또는 한글 뜻 검색 (예: k2tog, 늘리기, sc)"
        aria-label="뜨개 약어 검색"
      />

      <ul className="space-y-2.5">
        {filtered.map((item) => (
          <li
            key={`${item.category}-${item.abbr}`}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-base font-semibold text-foreground">
                {item.abbr}
              </span>
              <span className="text-sm font-medium text-primary">
                {item.korean}
              </span>
              <Badge variant="secondary" className="ml-auto">
                {CATEGORY_LABELS[item.category]}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{item.english}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.note}
            </p>
          </li>
        ))}
        {filtered.length === 0 ? (
          <li className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
            검색어와 일치하는 약어를 찾지 못했습니다.
          </li>
        ) : null}
      </ul>
    </div>
  );
};

export default AbbreviationDictionary;
