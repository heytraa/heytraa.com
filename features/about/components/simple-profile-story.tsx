"use client";

import React from "react";
import { useLanguage } from "@/shared/context/language-context";

/**
 * Section 1: Background & Profil Diri (Clean Editorial & Storytelling Style)
 * Framed inside a sleek card container with balanced typography, harmonious colors, and authentic signature.
 */
export function SimpleProfileStory() {
  const { lang } = useLanguage();

  return (
    <section className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md p-5 sm:p-6 md:p-7 shadow-2xs transition-colors duration-200">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#2D3342] dark:text-[#F5F8F9]">
          {lang === "id" ? "Tentang" : "About"}
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
          {lang === "id"
            ? "Pengenalan singkat mengenai siapa saya dan apa yang saya bangun."
            : "A brief introduction to who I am and what I engineer."}
        </p>
      </div>

      {/* Subtle Dashed Divider */}
      <div className="w-full border-t border-dashed border-slate-200 dark:border-slate-800 my-3 sm:my-4" />

      {/* Narrative Body - Readable, comfortable editorial flow */}
      <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed sm:leading-7">
        <p>
          {lang === "id"
            ? "Putra Rizky Nugraha adalah seorang Software Developer & Fullstack Engineer yang membangun fondasi teknis secara mandiri — melalui pembelajaran terarah, eksperimen langsung, dan proyek-proyek riil — hingga bertransisi penuh ke peran Software Developer profesional. Fokus utama saya saat ini adalah backend engineering dan sistem AI produksi menggunakan Golang (Fiber, GORM) dengan prinsip Clean Architecture & Modular Monolith, serta Python (FastAPI, LangGraph, Taskiq, Redis, PostgreSQL + pgvector). Di sisi frontend, saya menggunakan React, Next.js, dan TypeScript untuk merancang antarmuka yang responsif dan terstruktur dengan baik."
            : "Putra Rizky Nugraha is a Software Developer & Fullstack Engineer who built his technical foundation independently — through self-directed learning, hands-on experimentation, and real-world projects — before transitioning full-time into professional software engineering. My primary focus right now is backend architecture and production AI systems using Golang (Fiber, GORM) with Clean Architecture & Modular Monolith principles, paired with Python (FastAPI, LangGraph, Taskiq, Redis, PostgreSQL + pgvector). On the frontend side, I use React, Next.js, and TypeScript to build responsive, well-structured interfaces."}
        </p>

        <p>
          {lang === "id"
            ? "Jalur saya menuju rekayasa perangkat lunak berawal dari latar belakang yang berbeda — pemeliharaan elektrikal dan elektronika industri — yang membentuk disiplin troubleshooting sistematis sebelum akhirnya saya bertransisi penuh menjadi Software Developer."
            : "My path into software engineering started from a different background — industrial electronics and electrical maintenance — which shaped my systematic troubleshooting discipline before transitioning full-time into a Software Developer role."}
        </p>

        <p>
          {lang === "id"
            ? "Di ranah AI engineering, Putra Rizky Nugraha merancang dan membangun arsitektur microservice AI siap produksi — mencakup Deterministic Parallel LangGraph workflows, Hybrid RAG (PostgreSQL + pgvector & Qdrant), pemisahan pemrosesan multimodal Vision & OCR dengan verifikasi kalkulasi deterministik di Pure Python, tiered LLM routing dengan anti-DLP, serta observability dan tata kelola biaya LLM menggunakan Langfuse."
            : "In AI engineering, Putra Rizky Nugraha designs and builds production-ready AI microservices — spanning Deterministic Parallel LangGraph workflows, Hybrid RAG (PostgreSQL + pgvector & Qdrant), decoupled multimodal Vision & OCR processing with deterministic Pure Python verification, tiered LLM routing with anti-DLP sanitization, and per-node LLM observability & cost governance with Langfuse."}
        </p>

        <p>
          {lang === "id"
            ? "Putra Rizky Nugraha adalah seorang pembelajar mandiri yang terbiasa mengeksplorasi teknologi baru secara independen, serta memiliki komitmen penuh untuk membangun sistem perangkat lunak yang andal, aman, dan siap skala."
            : "Putra Rizky Nugraha is a self-driven learner, accustomed to exploring new technologies independently, and fully committed to engineering reliable, secure, and scalable software systems."}
        </p>
      </div>
    </section>
  );
}
