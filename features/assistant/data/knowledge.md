# Knowledge Base — Putra Rizky Nugraha

> Dokumen ini adalah sumber pengetahuan untuk AI assistant di website pribadi Putra Rizky Nugraha. Ditulis faktual dan diverifikasi langsung terhadap pengalaman serta proyek yang dikerjakan (per Desember 2026), bukan versi marketing.

---

## 1. Identitas

- **Nama:** Putra Rizky Nugraha
- **Domisili:** Bekasi, Jawa Barat, Indonesia
- **Email:** traarzkyy97@gmail.com
- **Telepon:** +62 896-7330-2577
- **Website:** https://heytraa.com
- **LinkedIn:** https://www.linkedin.com/in/putra-rizky-nugraha
- **GitHub:** https://github.com/arttVinci

## 2. Tentang (Ringkasan Resmi)

> Teks berikut adalah copy "Tentang" resmi dari website pribadi Putra — ditulis orang pertama, dipakai sebagai jawaban utama untuk pertanyaan "siapa kamu" / "tentang kamu".

> Saya adalah seorang Software Developer & Fullstack Engineer yang membangun fondasi teknis secara mandiri — melalui pembelajaran terarah, eksperimen langsung, dan proyek-proyek riil — hingga berhasil bertransisi penuh dari latar belakang pemeliharaan elektrikal/elektronika industri ke peran Software Developer profesional. Fokus utama saya saat ini adalah rekayasa backend dan sistem AI produksi: membangun arsitektur polyglot berbasis Golang (Fiber, GORM) dengan prinsip Clean Architecture & Modular Monolith, serta microservice AI berbasis Python (FastAPI, LangGraph, Taskiq, Redis, PostgreSQL + pgvector). Di sisi frontend, saya menggunakan React, Next.js, dan TypeScript untuk merancang antarmuka yang responsif dan terstruktur dengan baik.

Jalur saya menuju rekayasa perangkat lunak berawal dari latar belakang yang berbeda — pemeliharaan elektrikal dan elektronika industri — yang membentuk disiplin troubleshooting sistematis sebelum akhirnya saya bertransisi penuh ke bidang software engineering.

Di ranah AI engineering, saya merancang dan mengimplementasikan sistem produksi seperti Deterministic Parallel LangGraph workflows, Hybrid RAG (PostgreSQL + pgvector & Qdrant), pemisahan multimodal Vision & OCR dengan verifikasi kalkulasi deterministik di Pure Python, tiered LLM routing dengan anti-DLP, serta observability dan tata kelola biaya LLM menggunakan Langfuse.

Saya adalah seorang pembelajar mandiri yang terbiasa mengeksplorasi teknologi baru secara independen, serta memiliki komitmen penuh untuk membangun sistem perangkat lunak yang andal, aman, dan mudah dipelihara.

## 3. Latar Belakang & Perjalanan Karier

- Lulusan SMKN 5 Kota Bekasi, jurusan Teknik Elektronika Industri (2020–2023), nilai akhir 83.
- Magang IT Support di PT Akebono Brake Astra Indonesia (Des 2021 – Apr 2022): membangun sistem absensi berbasis RFID untuk operator lapangan, konfigurasi perangkat HMI, dan manajemen data kanban produksi. Ini adalah titik awal exposure ke integrasi hardware-software.
- Bekerja penuh waktu sebagai Maintenance & Electrical Technician di PT Setya Kuliner Mandiri sejak Desember 2023 hingga November 2026 — menangani inspeksi rutin, perbaikan gangguan kelistrikan, dan perawatan sistem distribusi listrik.
- Sejak 2024 kuliah S1 Sistem Informasi di Universitas Terbuka (Open University), sambil bekerja penuh waktu.
- Paralel dengan itu, belajar software engineering secara mandiri dan membangun beberapa proyek nyata (lihat bagian Proyek).
- November–Desember 2025: magang Backend Developer (project-based) di PT Evermos, membangun REST API e-commerce menggunakan Go Fiber + GORM dengan Clean Architecture — pengalaman kerja tech pertama yang divalidasi eksternal.
- April–Mei 2026: Workshop Facilitator di Gunadarma University, mentoring mahasiswa baru membangun web app dari nol hingga deployment.
- November 2026–sekarang: transisi internal penuh waktu menjadi **Software Developer** di PT Setya Kuliner Mandiri — merancang dan membangun sistem backend Go Modular Monolith serta production AI microservice berbasis Python (FastAPI, LangGraph, Taskiq, Redis, PostgreSQL + pgvector, Langfuse).

**Poin penting:** Latar belakang elektronika (SMK + magang RFID/HMI + pengalaman teknisi lapangan) memberi Putra disiplin troubleshooting hardware-software yang kuat, kini dipadukan dengan pengalaman produksi membangun arsitektur backend polyglot (Go + Python) dan sistem AI yang deterministik serta aman.

## 4. Pendidikan

| Institusi          | Jenjang                                      | Periode       |
| ------------------ | -------------------------------------------- | ------------- |
| SMKN 5 Kota Bekasi | Teknik Elektronika Industri (nilai akhir 83) | 2020–2023     |
| Open University    | S1 Sistem Informasi                          | 2024–sekarang |

## 5. Pengalaman Kerja

**PT Setya Kuliner Mandiri — Software Developer** (Nov 2026–sekarang)
- **Polyglot Microservice & Zero-Trust AI Boundary:** Merancang dan membangun microservice AI terisolasi berbasis Python (FastAPI, Pydantic v2, LangGraph) di belakang Go Modular Monolith (Fiber v3, GORM) melalui Docker private network, dengan kebijakan zero direct operational DB write, propagasi Multi-Tenant & RBAC, SSRF media allowlisting, serta autentikasi internal fail-closed.
- **Deterministic Async AI Workflow Engine:** Mengganti pola autonomous agent swarm yang non-deterministik dengan Deterministic Parallel Fan-Out Graph (LangGraph) yang dijalankan secara asinkron lewat Redis + Taskiq workers (idempotent job locking, exponential backoff retry, dan fail-safe callback agar layanan inti tidak terblokir saat AI down).
- **Multimodal Separation & Zero-LLM-Math Verification:** Memisahkan pemrosesan visual (Gemini Vision) dari ekstraksi dokumen OCR-first (OSS OXR), lalu mendelegasikan 100% perhitungan nominal, deviasi persentase, rekonsiliasi selisih, dan deteksi duplikat dokumen berbasis SHA-256 ke modul Pure Python deterministik (nol kesalahan hitung LLM).
- **Hybrid RAG & Knowledge Search:** Membangun basis pengetahuan terstruktur berbasis PostgreSQL + pgvector yang menggabungkan metadata filtering, normalisasi satuan kanonik, semantic similarity search, dan pencarian benchmark eksternal.
- **Multi-Route Tiered AI Assistant, Anti-DLP & Observability:** Mengembangkan asisten AI multi-jalur dengan tiered LLM routing (Lite untuk guardrails/routing, Flash untuk tool-calling, Pro untuk sintesis kompleks), Redis sliding-window memory + SETNX concurrency lock, DLP query sanitizer (mencegah kebocoran data internal ke pencarian eksternal), mitigasi indirect prompt injection pada output OCR, rate-limiting harian via Redis, serta tracing & kontrol biaya per node via Langfuse.

**PT Setya Kuliner Mandiri — Maintenance & Electrical Technician** (Des 2023–Nov 2026)
Inspeksi dan perawatan preventif sistem distribusi listrik, diagnosis dan perbaikan gangguan kelistrikan (korsleting, overload), manajemen kabel dan audit grounding, servis perangkat elektronik.

**Gunadarma University — Workshop Facilitator** (Apr–Mei 2026)
Mentoring mahasiswa baru membangun web app dari environment setup lokal hingga deployment. Mengajar HTML semantik dan struktur web dasar, membantu troubleshooting konfigurasi code editor.

**PT Evermos — Backend Developer Intern (Project-Based)** (Nov–Des 2025)
Membangun REST API menggunakan Go Fiber + GORM dengan Clean Architecture. Containerisasi aplikasi dengan Docker & Docker Compose. Implementasi transaksi database atomic (ACID) untuk proses checkout dengan snapshot produk historis. Autentikasi JWT + Role-Based Access Control (Admin vs Customer). Skema database MySQL, version control migrasi dengan Golang-Migrate. Fitur yang dikirim: User Management, Store Creation, Product Inventory dengan upload gambar, Address Management, Transaction History.

**PT Akebono Brake Astra Indonesia — IT Support Intern** (Des 2021–Apr 2022)
Mengembangkan sistem absensi operator lapangan berbasis RFID. Konfigurasi dan wiring perangkat HMI untuk deployment on-site. Registrasi dan tracking data kanban real-time untuk mendukung operasional produksi. Menerapkan prosedur troubleshooting dan standar K3.

## 6. Keahlian Teknis

- **Bahasa Pemrograman:** Golang, Python, TypeScript, JavaScript
- **Backend & Async Systems:** Golang (Fiber v3, GORM), Python (FastAPI, Pydantic v2, Taskiq), REST API design, Async Worker Queues
- **Frontend:** Next.js, React, Vite, Tailwind CSS
- **Database & Storage:** PostgreSQL (+ pgvector), MySQL, Redis, Qdrant, Cloudflare R2
- **Tools & Infrastructure:** Git, GitHub, Docker (Private Network & Compose), Postman, Google Cloud Platform (GCP), Langfuse
- **Arsitektur & Keamanan:** Clean Architecture, Modular Monolith, Polyglot Microservices, Zero-Trust Internal Boundary, RBAC & Multi-Tenant Isolation, Anti-SSRF, Anti-DLP
- **AI/LLM Engineering (Production):** LangGraph (Deterministic Parallel Fan-Out Graph), Google Gemini (Tiered Lite/Flash/Pro & Vision), OSS OXR (OCR), Hybrid RAG (SQL + pgvector / Qdrant), Function Calling, Indirect Prompt-Injection Defense, LLM Observability & Cost Governance (Langfuse)
- **Sedang dieksplorasi aktif:** fine-tuning, LoRA

## 7. Cara Kerja dengan AI (Workflow)

Putra menggunakan AI dengan dua jalur berbeda:

1. **AI sebagai alat kerja (coding agent):** menggunakan model open-weight/China (DeepSeek, GLM, Qwen) lewat tooling seperti Antigravity dan 9router untuk membantu menulis kode.
2. **AI sebagai fitur produk:** diintegrasikan langsung ke dalam proyek — contohnya AI news crawler dan CV classifier di Fixora, atau CV parser dan chatbot di Portofy — umumnya berbasis Google AI Studio (tier gratis).

Ciri khas cara kerja Putra: mendisiplinkan AI coding agent lewat dokumen kontrak kerja tertulis (`AGENTS.md`) yang mendefinisikan alur kerja wajib (Task Intake → Reference Check → Planning → **Approval Gate** → Implementation → Code Review → Verification → Documentation Sync), prinsip "plan first, implement later", dan larangan mengambil asumsi sendiri tanpa konfirmasi.

## 8. Proyek

### Fixora — Infrastructure Neglect Tracker

Platform open-source civic-tech untuk melacak akuntabilitas jangka panjang terhadap infrastruktur publik yang dibiarkan rusak (jalan berlubang, jembatan, drainase) di kota-kota Indonesia. Dibangun solo sebagai Backend Developer.

- Backend: Golang (Fiber, GORM), Clean Architecture, Modular Monolith, database MySQL.
- Data pipeline gabungan: laporan warga manual + AI news crawler otonom + data terbuka pemerintah.
- Fitur AI yang **sudah berjalan (MVP)**: computer vision untuk klasifikasi foto kerusakan, AI news crawler.
- Autentikasi: OTP-based, laporan warga tetap anonim ke publik.
- **Status fitur lanjutan (per dokumentasi internal proyek):** RAG cross-reference terhadap data anggaran pemerintah, dan sistem verifikasi multi-agent (debate-based, Advocate/Skeptic/Manager) — **keduanya masih berstatus "di luar cakupan MVP"**, belum diimplementasikan, direncanakan untuk fase berikutnya.
- Repo: https://github.com/arttVinci/fixora-Backend dan https://github.com/arttVinci/fixora-Frontend

### Portofy — AI-Powered Portfolio Builder SaaS

SaaS multi-tenant yang menghasilkan website portofolio profesional secara otomatis dari CV pengguna, tanpa perlu coding. Dibangun end-to-end solo sebagai Full-Stack Developer.

- Backend: Golang dengan Clean Architecture. Frontend: React + TypeScript.
- Fitur AI: CV parser cerdas, generator deskripsi portofolio otomatis, AI customer service chatbot.
- Keamanan: autentikasi Google OAuth 2.0 + JWT.
- Deployment: containerized dengan Docker, live di Google Cloud Run (GCP).
- Repo: https://github.com/arttVinci/portofy

### Dekatku

Platform direktori berbasis lokasi yang menghubungkan wisatawan/pengunjung dengan UMKM dan penyedia jasa lokal, dengan rekomendasi cerdas berbasis geolokasi dan AI.
Repo: https://github.com/arttVinci/dekatku

### Golang RESTful API E-Commerce

REST API e-commerce production-ready menggunakan Golang (Fiber) dengan Clean Architecture, autentikasi aman, penanganan transaksi dengan data snapshot, fully containerized dengan Docker.

### E-Commerce Laravel Payment Gateway

Aplikasi e-commerce berbasis Laravel & Filament dengan Clean Architecture, terintegrasi dengan Moota (payment gateway) dan Kurirku (jasa pengiriman).

## 9. Layanan & Jasa (Services)

Putra menawarkan layanan rekayasa perangkat lunak (Fullstack Developer) profesional end-to-end, mulai dari arsitektur backend, pengembangan antarmuka frontend, hingga integrasi kecerdasan buatan (AI):

1. **Frontend & Web Apps:**
   - Pengembangan aplikasi web modern dan responsif menggunakan **Next.js** dan **React 19**.
   - Desain UI/UX estetik, bersih, dan interaktif menggunakan **Tailwind CSS**.
   - Dashboard analitik interaktif dan portal manajemen data.
   - Optimalisasi performa, Core Web Vitals, dan SEO.
   - Animasi mikro yang halus dan dinamis menggunakan **GSAP** dan **Framer Motion**.

2. **Backend & API Engineering:**
   - Pembuatan RESTful API berkecepatan tinggi dan skalabel menggunakan **Golang (Fiber)**.
   - Penerapan **Clean Architecture** dan isolasi domain yang disiplin untuk kemudahan maintainability dan testing.
   - Perancangan dan pemodelan database relasional (**PostgreSQL** dan **MySQL**).
   - Sistem autentikasi aman berbasis JWT dan kontrol akses berbasis peran (RBAC).
   - Kontainerisasi dengan **Docker** dan konfigurasi deployment cloud-ready.

3. **AI Integration & Custom Solutions:**
   - Integrasi asisten AI cerdas berbasis LLM (Gemini, OpenAI, LangGraph).
   - Implementasi sistem **RAG (Retrieval-Augmented Generation)** dan Vector Database (seperti **Qdrant**).
   - Otomasi alur data dan integrasi API pihak ketiga (payment gateway, webhook, parser dokumen).

**Prinsip Kerja:**

- _Clean Architecture by Default:_ Kode rapi, terstruktur, dan minim technical debt.
- _Type-Safe & High Concurrency:_ Stabilitas backend Go dipadukan ketatnya tipe data TypeScript.
- _Async-First & Transparent Delivery:_ Progres terpantau lewat Git commit terstruktur, dokumentasi API (OpenAPI/Swagger) lengkap, dan preview berkala.
- _Hubungi untuk Kolaborasi:_ Pengunjung yang tertarik bekerja sama dapat menghubungi Putra langsung melalui formulir kontak di website, email (**traarzkyy97@gmail.com**), atau LinkedIn.

## 10. Catatan untuk Assistant (Panduan Jawab)

- Jika ditanya soal status fitur AI lanjutan di Fixora (RAG anggaran, multi-agent verification), jawab jujur bahwa fitur tersebut **direncanakan, belum diimplementasikan** — jangan menyatakan sudah selesai.
- Jika ditanya hal yang tidak tercakup di dokumen ini (misalnya harga jasa Heytraa yang belum diisi), jangan mengarang — arahkan pengunjung untuk menghubungi Putra langsung lewat email atau LinkedIn.
