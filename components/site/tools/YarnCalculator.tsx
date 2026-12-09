"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

/**
 * 도안 총 소요량과 실 1볼 길이로 필요한 볼 수·총 무게를 계산한다.
 */
const YarnCalculator = () => {
  const [unit, setUnit] = useState<"m" | "yd">("m");
  const [requiredLength, setRequiredLength] = useState("1050");
  const [ballLength, setBallLength] = useState("125");
  const [ballWeightGram, setBallWeightGram] = useState("50");
  const [bufferPercent, setBufferPercent] = useState("10");

  const result = useMemo(() => {
    const req = Number(requiredLength);
    const perBall = Number(ballLength);
    const weight = Number(ballWeightGram);
    const buffer = Number(bufferPercent);

    if (
      !Number.isFinite(req) ||
      req <= 0 ||
      !Number.isFinite(perBall) ||
      perBall <= 0
    ) {
      return null;
    }

    const reqInMeters = unit === "m" ? req : req * 0.9144;
    const ballInMeters = unit === "m" ? perBall : perBall * 0.9144;
    const safeBuffer = Number.isFinite(buffer) && buffer >= 0 ? buffer : 0;
    const totalWithBuffer = reqInMeters * (1 + safeBuffer / 100);
    const exactBalls = reqInMeters / ballInMeters;
    const recommendedBalls = Math.ceil(totalWithBuffer / ballInMeters);
    const totalGrams =
      Number.isFinite(weight) && weight > 0 ? recommendedBalls * weight : null;

    return {
      exactBalls,
      recommendedBalls,
      totalWithBuffer: Math.round(totalWithBuffer),
      totalGrams,
    };
  }, [unit, requiredLength, ballLength, ballWeightGram, bufferPercent]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">도안 소요량과 실 정보 입력</CardTitle>
              <CardDescription>
                실 라벨의 길이와 무게를 기준으로 여유분 포함 필요 볼 수를 구합니다.
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Button
                type="button"
                size="sm"
                variant={unit === "m" ? "default" : "outline"}
                onClick={() => setUnit("m")}
              >
                미터(m)
              </Button>
              <Button
                type="button"
                size="sm"
                variant={unit === "yd" ? "default" : "outline"}
                onClick={() => setUnit("yd")}
              >
                야드(yd)
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="req-length">도안 총 필요 길이 ({unit})</Label>
            <Input
              id="req-length"
              type="number"
              min="1"
              value={requiredLength}
              onChange={(event) => setRequiredLength(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ball-length">실 1볼당 길이 ({unit})</Label>
            <Input
              id="ball-length"
              type="number"
              min="1"
              value={ballLength}
              onChange={(event) => setBallLength(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ball-weight">실 1볼당 무게 (g, 선택)</Label>
            <Input
              id="ball-weight"
              type="number"
              min="1"
              value={ballWeightGram}
              onChange={(event) => setBallWeightGram(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="buffer-percent">여유분 (%)</Label>
            <Input
              id="buffer-percent"
              type="number"
              min="0"
              max="50"
              value={bufferPercent}
              onChange={(event) => setBufferPercent(event.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card size="sm">
          <CardHeader>
            <CardDescription>여유분 포함 권장 볼 수</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {result ? `${result.recommendedBalls}볼` : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>여유분 제외 계산값</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {result ? `${result.exactBalls.toFixed(1)}볼` : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>예상 총 무게</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {result?.totalGrams ? `${result.totalGrams}g` : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {result ? (
        <p className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          스와치, 실 잇기, 기장 조절을 고려해 여유분 포함 총{" "}
          <strong className="font-medium text-foreground">
            약 {result.totalWithBuffer.toLocaleString()}m
          </strong>{" "}
          분량({result.recommendedBalls}볼)을 같은 LOT 번호로 한 번에 구매하는 편이
          안전합니다.
        </p>
      ) : null}
    </div>
  );
};

export default YarnCalculator;
