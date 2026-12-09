"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * 10cm 게이지로 목표 치수의 코수·단수와 도안 대비 비율을 계산한다.
 */
const GaugeCalculator = () => {
  const [myStitches, setMyStitches] = useState("20");
  const [myRows, setMyRows] = useState("28");
  const [targetWidthCm, setTargetWidthCm] = useState("52");
  const [targetLengthCm, setTargetLengthCm] = useState("58");
  const [patternStitches, setPatternStitches] = useState("22");

  const result = useMemo(() => {
    const sts = Number(myStitches);
    const rows = Number(myRows);
    const width = Number(targetWidthCm);
    const length = Number(targetLengthCm);
    const patSts = Number(patternStitches);

    const validGauge = Number.isFinite(sts) && sts > 0 && Number.isFinite(rows) && rows > 0;
    const neededStitches =
      validGauge && Number.isFinite(width) && width > 0
        ? Math.round((sts / 10) * width)
        : null;
    const neededRows =
      validGauge && Number.isFinite(length) && length > 0
        ? Math.round((rows / 10) * length)
        : null;

    const widthDiffPercent =
      Number.isFinite(sts) && sts > 0 && Number.isFinite(patSts) && patSts > 0
        ? ((patSts / sts - 1) * 100)
        : null;

    return { neededStitches, neededRows, widthDiffPercent };
  }, [myStitches, myRows, targetWidthCm, targetLengthCm, patternStitches]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">내 게이지 및 목표 치수 입력</CardTitle>
          <CardDescription>
            물세탁·건조를 마친 스와치의 10×10cm 기준 숫자를 입력해 주세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="my-stitches">내 게이지 — 10cm당 코수</Label>
            <Input
              id="my-stitches"
              type="number"
              min="1"
              step="0.5"
              value={myStitches}
              onChange={(event) => setMyStitches(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="my-rows">내 게이지 — 10cm당 단수</Label>
            <Input
              id="my-rows"
              type="number"
              min="1"
              step="0.5"
              value={myRows}
              onChange={(event) => setMyRows(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="target-width">목표 너비 (cm)</Label>
            <Input
              id="target-width"
              type="number"
              min="1"
              step="0.5"
              value={targetWidthCm}
              onChange={(event) => setTargetWidthCm(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="target-length">목표 길이 (cm)</Label>
            <Input
              id="target-length"
              type="number"
              min="1"
              step="0.5"
              value={targetLengthCm}
              onChange={(event) => setTargetLengthCm(event.target.value)}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="pattern-stitches">
              도안 권장 게이지 — 10cm당 코수 (비교용, 선택)
            </Label>
            <Input
              id="pattern-stitches"
              type="number"
              min="1"
              step="0.5"
              value={patternStitches}
              onChange={(event) => setPatternStitches(event.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card size="sm">
          <CardHeader>
            <CardDescription>목표 너비에 필요한 코수</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {result.neededStitches !== null ? `${result.neededStitches}코` : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>목표 길이에 필요한 단수</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {result.neededRows !== null ? `${result.neededRows}단` : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>도안 대비 예상 너비 변화</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {result.widthDiffPercent !== null
                ? `${result.widthDiffPercent >= 0 ? "+" : ""}${result.widthDiffPercent.toFixed(1)}%`
                : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {result.widthDiffPercent !== null ? (
        <p className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          {Math.abs(result.widthDiffPercent) < 2
            ? "도안 게이지와 거의 일치합니다. 도안 지시대로 진행해도 큰 오차가 나지 않습니다."
            : result.widthDiffPercent > 0
              ? `내 게이지가 도안보다 헐겁습니다. 도안 그대로 뜨면 완성 너비가 약 ${result.widthDiffPercent.toFixed(1)}% 커지므로 바늘을 한 호수 줄이거나 한 사이즈 작게 뜨는 것을 고려해 보세요.`
              : `내 게이지가 도안보다 촘촘합니다. 도안 그대로 뜨면 완성 너비가 약 ${Math.abs(result.widthDiffPercent).toFixed(1)}% 작아지므로 바늘을 한 호수 키우거나 한 사이즈 크게 뜨는 것을 고려해 보세요.`}
        </p>
      ) : null}
    </div>
  );
};

export default GaugeCalculator;
