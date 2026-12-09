"use client";

import { useMemo, useState } from "react";
import { NEEDLE_SIZES } from "@/lib/knitbook/tools-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * 대바늘·코바늘 mm / US / 한국·일본 호수 변환표를 검색·필터링한다.
 */
const NeedleConverter = () => {
  const [needleType, setNeedleType] = useState<"all" | "knitting" | "crochet">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return NEEDLE_SIZES.filter((row) => {
      if (needleType !== "all" && row.type !== needleType) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return `${row.mm} ${row.us} ${row.jpKr} ${row.yarnWeight}`
        .toLowerCase()
        .includes(normalized);
    });
  }, [needleType, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={needleType === "all" ? "default" : "outline"}
          onClick={() => setNeedleType("all")}
        >
          전체
        </Button>
        <Button
          type="button"
          size="sm"
          variant={needleType === "knitting" ? "default" : "outline"}
          onClick={() => setNeedleType("knitting")}
        >
          대바늘
        </Button>
        <Button
          type="button"
          size="sm"
          variant={needleType === "crochet" ? "default" : "outline"}
          onClick={() => setNeedleType("crochet")}
        >
          코바늘
        </Button>
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="mm, US, 호수, 실 굵기 검색 (예: 4.5, 6호, DK)"
          aria-label="바늘 호수 검색"
          className="sm:ml-auto sm:max-w-xs"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 font-medium">구분</th>
              <th className="px-3 py-2.5 font-medium">mm</th>
              <th className="px-3 py-2.5 font-medium">US</th>
              <th className="px-3 py-2.5 font-medium">한국/일본</th>
              <th className="px-3 py-2.5 font-medium">어울리는 실 굵기</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((row) => (
              <tr key={`${row.type}-${row.mm}-${row.jpKr}`}>
                <td className="px-3 py-2.5 text-xs text-muted-foreground">
                  {row.type === "knitting" ? "대바늘" : "코바늘"}
                </td>
                <td className="px-3 py-2.5 font-medium tabular-nums">
                  {row.mm}mm
                </td>
                <td className="px-3 py-2.5 tabular-nums">{row.us}</td>
                <td className="px-3 py-2.5">{row.jpKr}</td>
                <td className="px-3 py-2.5 text-muted-foreground">
                  {row.yarnWeight}
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-8 text-center text-sm text-muted-foreground"
                >
                  검색 조건에 맞는 바늘 호수가 없습니다.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NeedleConverter;
