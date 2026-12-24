# Resume Portfolio — YYC3-Resume-Portfolio

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Resume-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Resume-Portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

一位全栈工程师（Team Lead · CTRM 与物流系统）的英文交互式在线简历单页：Experience 两段工作经历（Fendahl Technology / Excellon Software）、Technical skills 三组技能卡（应用开发 / 数据库 / 交付运维）、Education & certifications 学历与认证，以及 mailto 联系区。深紫工作台风格，纯静态零依赖数据。React 19 + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **单页简历**（`src/App.tsx`）：Experience / Skills / Education 三锚点导航 + hero 简介，`aria-labelledby` 语义分区与编号章节标题。
- **经历时间线**：Team Lead（Fendahl Technology，2019–今，CTRM 与物流）与 Software Developer（Excellon Software，2016–2019），各含 4 条要点（工作流构建、SQL 优化、审计日志、GST 集成等）。
- **三组技能卡**：Application development（C#/.NET/EF/LINQ/Java/C 等）、Databases（SQL Server/PL-SQL/Oracle 11g）、Delivery & operations（IIS 部署、性能调优、团队领导）。
- **教育与认证**：计算机工程学士（2012–2016，KITS Ramtek）+ Foundational C# with Microsoft、Java 认证；语言（English/Marathi/Hindi）。
- **系统感视觉**（SystemsIllustration）：内联 SVG 网格插画与等宽字体标注，无图片资源。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 简历单页"]
    B --> C["hero + SystemsIllustration"]
    B --> D["Experience 时间线"]
    B --> E["Skills 三组卡"]
    B --> F["Education + mailto 联系"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 19 StrictMode 入口 |
| `src/App.tsx` | 简历数据（roles/skills/education）、分区渲染、SVG 图标系统 |
| `src/index.css` | Tailwind CSS 4 样式与深紫主题 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 静态简历页：无账号、无后端、无网络请求、无追踪。
- 联系方式为简历主人公开邮箱的 mailto 链接，无表单、无数据收集。
- 全部内容静态内联于 `src/App.tsx`，图标为内联 SVG。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-resume-portfolio/README.md) · [架构说明](./docs/yyc3-resume-portfolio/yyc3-resume-portfolio-架构说明.md) · [快速开始与构建测试](./docs/yyc3-resume-portfolio/yyc3-resume-portfolio-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-resume-portfolio/yyc3-resume-portfolio-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

An English interactive one-page résumé of a full-stack engineer (Team Lead · CTRM & logistics): two Experience entries (Fendahl Technology / Excellon Software), three Technical skills cards (application development / databases / delivery & operations), Education & certifications, and a mailto contact section. Dark-violet workspace styling, fully static with zero data dependencies. React 19 + Vite 8 + Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **One-page résumé** (`src/App.tsx`): Experience / Skills / Education anchor navigation plus a hero intro, with `aria-labelledby` semantic sections and numbered section titles.
- **Experience timeline**: Team Lead (Fendahl Technology, 2019–present, CTRM & logistics) and Software Developer (Excellon Software, 2016–2019), each with four highlight bullets (workflow builds, SQL optimization, audit logging, GST integration, and more).
- **Three skill cards**: Application development (C#/.NET/EF/LINQ/Java/C, …), Databases (SQL Server/PL-SQL/Oracle 11g), Delivery & operations (IIS deployments, performance tuning, team leadership).
- **Education & certifications**: Bachelor of Engineering in Computer Technology (2012–2016, KITS Ramtek) plus Foundational C# with Microsoft and a Java certification; languages (English/Marathi/Hindi).
- **Systems illustration** (`SystemsIllustration`): inline SVG grid artwork with monospace annotations — no image assets.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx résumé page"]
    B --> C["hero + SystemsIllustration"]
    B --> D["Experience timeline"]
    B --> E["Skills trio"]
    B --> F["Education + mailto contact"]
```

### Security / Privacy

- Static résumé page: no accounts, no backend, no network requests, no tracking.
- Contact is a plain mailto link to the profile owner's public email — no forms, no data collection.
- All content is static in `src/App.tsx`; icons are inline SVG.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
