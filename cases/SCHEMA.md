# 历史案例库 Schema 说明

本文档说明 `cases/` 目录下历史困境案例的数据结构、字段规范与核验要求。
类型定义见 [lib/types/historical-case.ts](../lib/types/historical-case.ts)。

---

## 1. 总体约定

- 案例数据采用 **TypeScript** 编写，第一版**不引入运行时校验依赖**。
- 主镜像与旁证**共用同一 `HistoricalCase` 结构**，不另立旁证 Schema。
- 案例文件位于 `cases/` 目录，结构示例位于 `cases/examples/`。
- `cases/examples/schema-example.ts` **仅用于结构与类型验证，不得作为正式案例发布**。

---

## 2. 字段说明

### HistoricalCase

| 字段 | 类型 | 必填 | 用途 |
|---|---|---|---|
| `id` | `string` | 是 | 案例唯一 ID，建议 kebab-case |
| `title` | `string` | 是 | 案例标题，简短概括困境 |
| `dilemmaType` | `string` | 是 | 困境类型，第一版不锁定枚举（见第 4 节） |
| `figure` | `HistoricalFigure` | 是 | 历史人物 |
| `situation` | `string` | 是 | 处境：困境背景 |
| `choice` | `string` | 是 | 选择：当事人的关键抉择 |
| `result` | `string` | 是 | 结果：选择的直接后果 |
| `cost` | `string` | 是 | 代价：当事人或群体承受的代价 |
| `sources` | `HistoricalSource[]` | 是 | 史料来源，至少 1 条 |
| `role` | `'main' \| 'witness'` | 是 | 主镜像 / 旁证 |
| `tags` | `string[]` | 否 | 语义检索辅助标签 |
| `verificationStatus` | `VerificationStatus` | 是 | 案例整体核验状态 |
| `createdAt` | `ISODateString` | 是 | 创建日期，ISO 8601 |
| `updatedAt` | `ISODateString` | 是 | 最近更新日期，ISO 8601 |

### HistoricalFigure

| 字段 | 类型 | 必填 | 用途 |
|---|---|---|---|
| `name` | `string` | 是 | 人物姓名 |
| `dynasty` | `string` | 是 | 朝代 |
| `era` | `string` | 否 | 年代或在位区间，自由文本 |

### HistoricalSource

| 字段 | 类型 | 必填 | 用途 |
|---|---|---|---|
| `title` | `string` | 是 | 史料或文献名称 |
| `type` | `'primary' \| 'secondary'` | 是 | 一手史料 / 二手研究 |
| `citation` | `string` | 是 | 规范引用（书名、卷次、篇目） |
| `url` | `string` | 否 | 可访问链接 |
| `locator` | `string` | 否 | 页码、卷次、章节等定位 |
| `verificationStatus` | `VerificationStatus` | 是 | 该条史料的核验状态 |
| `notes` | `string` | 否 | 备注 |

### 日期格式

- `createdAt` 与 `updatedAt` 使用 **ISO 8601 字符串**。
- 推荐格式：`YYYY-MM-DD`（如 `2026-07-24`）。
- 如需精确到时间：`YYYY-MM-DDTHH:mm:ss+08:00`。
- 类型层仅以 `ISODateString = string` 别名表示，**不做运行时格式校验**。

---

## 3. 主镜像与旁证如何区分

| 维度 | 主镜像 `role: 'main'` | 旁证 `role: 'witness'` |
|---|---|---|
| Schema | 共用 `HistoricalCase` | 共用 `HistoricalCase` |
| 字段 | 全字段必填 | 全字段必填 |
| 内容详略 | 处境/选择/结果/代价应详尽 | 各字段可更加简短 |
| 数量约束 | 一次结果 1 个 | 一次结果 2 个 |
| 用途 | 详细分析 | 辅助性佐证 |

**设计理由**：避免维护两套相互重复的 Schema；旁证的字段集合与主镜像一致，仅内容详略不同。

---

## 4. 困境类型（dilemmaType）为何不固定成枚举

第一版 `dilemmaType` 使用 `string` 而非联合类型或枚举，原因：

1. **分类体系不能凭空锁死**：困境的分类法涉及历史学、决策学、伦理学多维视角，需在首批真实案例积累后再归纳。
2. **避免阻塞案例编写**：若第一版即限定为 `'power' | 'survival' | ...`，编写者会被迫把案例塞进预设分类。
3. **升级路径明确**：未来应升级为**受控分类词表**（controlled vocabulary），由人工维护一份分类清单，类型层再收紧为联合类型。

**当前约束**：
- 编写者应使用语义清晰的中文短语，如 `"权力与忠诚"`、`"生存与尊严"`。
- 同义异名（如 `"忠诚"` 与 `"忠义"`）应在后续阶段统一。

---

## 5. 史料核验状态（VerificationStatus）

| 状态 | 含义 | 是否可用于正式发布 |
|---|---|---|
| `unverified` | 未核验：尚未进入核验流程 | 否 |
| `reviewed` | 已初审：经过初步核对，但未最终确认 | 否 |
| `verified` | 已核验：通过核验流程 | 是 |
| `disputed` | 存在史料争议：史学界存在明显分歧 | 视情况，需在 `notes` 注明争议 |

### 案例整体核验状态

- `HistoricalCase.verificationStatus` 表示**案例整体**的核验状态。
- 通常取 `sources` 中**最低**核验状态（如任一来源为 `unverified`，则案例整体为 `unverified`）。
- 案例整体核验状态**不得高于**其任一来源的核验状态。

---

## 6. 正式案例进入案例库前的最低要求

一个案例可作为正式案例（非 `cases/examples/`）入库，需满足：

1. **人物真实**：`figure` 必须为真实历史人物，`dynasty` 与 `era` 符合史实。
2. **史料可查**：`sources` 至少 1 条，且至少 1 条 `verificationStatus` 为 `verified`。
3. **案例整体核验状态**：`verificationStatus` 至少为 `verified`。
4. **不得编造**：`situation`、`choice`、`result`、`cost` 必须基于 `sources` 中列出的史料，**不得由模型自由编造**。
5. **争议标注**：若存在史料争议，案例整体 `verificationStatus` 置为 `disputed`，并在 `sources[].notes` 或 `tags` 中标注争议点。
6. **ID 不冲突**：`id` 在 `cases/` 全局唯一。
7. **日期规范**：`createdAt` 与 `updatedAt` 使用 ISO 8601 字符串。

---

## 7. 示例文件说明

- 位置：`cases/examples/schema-example.ts`
- **仅用于 Schema 与 TypeScript 类型验证，不得作为正式案例发布**。
- 文件中的人物、事件、史料均为**虚构占位内容**，不代表真实历史。
- 正式案例必须经过核验流程（见第 6 节）。

---

## 8. 后续演进点

- `dilemmaType` 升级为受控分类词表。
- 引入运行时校验（如 zod）——需经人工评估后再决定，本阶段不引入新依赖。
- 案例核验流程文档化（独立于 Schema 之外）。
- 案例检索字段（如 `tags`、`figure.dynasty`）的索引方案。
