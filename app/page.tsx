"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Bot,
  Factory,
  Database,
  Truck,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Search,
  Layers,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SSCQuoteHomepage() {
  const flow = [
    { icon: Upload, title: "도면 업로드", desc: "PDF · DXF · DWG · 이미지 · BOM 파일 등록" },
    { icon: Bot, title: "AI 가공 분석", desc: "재질, 두께, 수량, 절곡, 타공, 누락정보 자동 정리" },
    { icon: Database, title: "자재 재고 확인", desc: "신성 내부 재고와 협력 코일센터 재고 동시 조회" },
    { icon: FileText, title: "빠른 견적 작성", desc: "가능 여부, 납기, 예상 원가를 기반으로 견적서 발행" },
  ];

  const services = [
    "레이저 절단",
    "절곡",
    "타공",
    "용접",
    "분체/도장",
    "정밀 판금",
    "방음판 부품",
    "태양광 구조물",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20">
              <Factory className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight">SSC 판금정밀 의뢰</p>
              <p className="text-xs text-slate-400">Smart Fabrication Quote Platform</p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-white">가공 서비스</a>
            <a href="#process" className="hover:text-white">AI 견적 프로세스</a>
            <a href="#inventory" className="hover:text-white">자재 재고 연동</a>
            <a href="#patent" className="hover:text-white">독점 기술</a>
          </nav>

          <Button className="rounded-2xl bg-cyan-400 px-5 font-semibold text-slate-950 hover:bg-cyan-300">
            견적 의뢰하기
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.18),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.22),transparent_35%)]" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
                <ShieldCheck className="h-4 w-4" />
                도면 분석 · 자재 재고 · 협력 코일센터 연동형 견적 플랫폼
              </div>

              <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-6xl">
                도면을 올리면,
                <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  가공 가능 여부까지
                </span>
                빠르게 판단합니다.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                SSC 판금정밀 의뢰 앱은 고객 도면과 가공 조건을 AI가 분석하고,
                신성 내부 재고와 협력 코일센터 재고를 함께 확인하여 견적 가능 여부,
                예상 납기, 담당자 확인사항을 정리합니다.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button className="h-13 rounded-2xl bg-cyan-400 px-7 text-base font-bold text-slate-950 hover:bg-cyan-300">
                  지금 견적 의뢰 <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  className="h-13 rounded-2xl border-white/20 bg-white/5 px-7 text-base text-white hover:bg-white/10"
                >
                  관리자 데모 보기
                </Button>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <b className="block text-2xl text-white">AI</b>도면 분석
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <b className="block text-2xl text-white">DB</b>자재 매칭
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <b className="block text-2xl text-white">PDF</b>견적서 발행
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/20 blur-3xl" />

              <Card className="relative overflow-hidden rounded-[2rem] border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur-xl">
                <CardContent className="p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-300">견적 요청 접수</p>
                      <h2 className="text-2xl font-bold">SSC-Q-20260506-2048</h2>
                    </div>
                    <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                      자재 확인 가능
                    </span>
                  </div>

                  <div className="rounded-3xl border border-dashed border-cyan-300/40 bg-slate-950/45 p-6 text-center">
                    <Upload className="mx-auto mb-3 h-10 w-10 text-cyan-300" />
                    <p className="font-semibold">도면 파일을 업로드하세요</p>
                    <p className="mt-1 text-sm text-slate-400">PDF, DWG, DXF, JPG, XLSX</p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-900/70 p-4">
                      <p className="text-xs text-slate-400">재질</p>
                      <p className="mt-1 font-bold">POSMAC</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 p-4">
                      <p className="text-xs text-slate-400">두께</p>
                      <p className="mt-1 font-bold">2.3T</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 p-4">
                      <p className="text-xs text-slate-400">수량</p>
                      <p className="mt-1 font-bold">500 EA</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 p-4">
                      <p className="text-xs text-slate-400">희망 납기</p>
                      <p className="mt-1 font-bold">5 영업일</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-3xl bg-slate-900/80 p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <Bot className="h-5 w-5 text-cyan-300" />
                      <p className="font-bold">AI 분석 결과</p>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        레이저 절단 + 절곡 가공 가능성 높음
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        신성 내부 재고 일부 보유
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        부족분은 협력 코일센터 A에서 조달 가능
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-cyan-300">Processing Services</p>
              <h2 className="mt-2 text-3xl font-black">의뢰 가능한 가공 서비스</h2>
            </div>
            <p className="hidden max-w-md text-sm text-slate-400 md:block">
              정밀 판금부터 도로시설물 부품, 태양광 구조물까지 신성의 생산 설비와
              협력 네트워크를 기반으로 대응합니다.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {services.map((s) => (
              <div
                key={s}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center font-semibold text-slate-100 hover:border-cyan-300/40 hover:bg-cyan-300/10"
              >
                {s}
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="mb-10 text-center">
              <p className="text-sm font-semibold text-cyan-300">Smart Quote Flow</p>
              <h2 className="mt-2 text-3xl font-black">도면 접수부터 견적서까지 한 흐름으로</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {flow.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="rounded-3xl border-white/10 bg-slate-900/70 text-white">
                    <CardContent className="p-6">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <p className="text-sm text-slate-500">STEP {idx + 1}</p>
                      <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{item.desc}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="inventory" className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-cyan-300">Inventory Intelligence</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">
              신성 내부 재고와 협력 코일센터 재고를 함께 확인
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              일반 견적 앱은 고객 요청만 받습니다. SSC 플랫폼은 요청된 재질과 두께가
              실제로 조달 가능한지, 내부 재고와 외부 협력사 재고를 비교해 납기
              가능성을 판단합니다.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "내부 재고 충분 / 부족 자동 구분",
                "협력 코일센터별 재질·두께·폭·중량 매칭",
                "대체 재질 또는 대체 두께 후보 제안",
                "자재 조달 리드타임을 반영한 납기 판단",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-slate-200">
                  <CheckCircle2 className="h-5 w-5 text-cyan-300" /> {t}
                </div>
              ))}
            </div>
          </div>

          <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white">
            <CardContent className="p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold">자재 매칭 결과</h3>
                <Search className="h-5 w-5 text-cyan-300" />
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl bg-emerald-400/10 p-5">
                  <div className="flex items-center justify-between">
                    <span>신성 내부 재고</span>
                    <b className="text-emerald-300">일부 보유</b>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">POSMAC 2.3T / 0.8 ton available</p>
                </div>

                <div className="rounded-3xl bg-cyan-400/10 p-5">
                  <div className="flex items-center justify-between">
                    <span>협력 코일센터 A</span>
                    <b className="text-cyan-300">조달 가능</b>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">부족분 1.2 ton / 리드타임 2일</p>
                </div>

                <div className="rounded-3xl bg-blue-400/10 p-5">
                  <div className="flex items-center justify-between">
                    <span>예상 생산 가능일</span>
                    <b className="text-blue-300">5영업일</b>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">자재 조달 2일 + 가공 3일</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="patent" className="mx-auto max-w-7xl px-6 pb-20">
          <div className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 to-blue-500/10 p-8 md:p-10">
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-sm font-semibold text-cyan-200">Proprietary Method</p>
                <h2 className="mt-2 text-3xl font-black">
                  도면 기반 가공 의뢰와 자재 조달 가능성 판단을 결합한 독점 프로세스
                </h2>
                <p className="mt-4 leading-7 text-slate-300">
                  AI 도면 분석, 내부 재고 매칭, 협력 코일센터 재고 조회, 대체 자재 추천,
                  납기 예측을 통합하여 단순 견적 접수를 넘어 실제 생산 가능성을 빠르게
                  판단합니다.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-3xl bg-slate-950/50 p-5">
                  <Layers className="mb-3 h-6 w-6 text-cyan-300" />
                  도면 분석
                </div>
                <div className="rounded-3xl bg-slate-950/50 p-5">
                  <Database className="mb-3 h-6 w-6 text-cyan-300" />
                  재고 매칭
                </div>
                <div className="rounded-3xl bg-slate-950/50 p-5">
                  <Truck className="mb-3 h-6 w-6 text-cyan-300" />
                  조달 판단
                </div>
                <div className="rounded-3xl bg-slate-950/50 p-5">
                  <Clock className="mb-3 h-6 w-6 text-cyan-300" />
                  납기 예측
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}