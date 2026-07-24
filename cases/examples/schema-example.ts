/**
 * ⚠️ 仅用于 Schema 与 TypeScript 类型验证，不得作为正式案例发布。
 *
 * 本文件中的人物、朝代、事件、史料均为虚构占位内容，不代表真实历史。
 * 正式案例必须经过核验流程，见 cases/SCHEMA.md 第 6 节。
 *
 * 本文件不构成任何历史事实陈述，仅用于验证 HistoricalCase 类型可被实例化。
 */

import type { HistoricalCase } from '@/lib/types/historical-case';

/** 虚构主镜像示例 */
const schemaExampleMain: HistoricalCase = {
  id: 'example-main-fictional',
  title: '虚构示例 · 主镜像',
  dilemmaType: '权力与忠诚',
  figure: {
    name: '占·示例',
    dynasty: '虚构朝代',
    era: '示例元年',
  },
  situation:
    '占位处境：示例人物在虚构朝代面临的困境描述，仅用于结构验证。',
  choice: '占位选择：示例人物作出的关键抉择。',
  result: '占位结果：该选择的直接后果。',
  cost: '占位代价：当事人承受的代价。',
  sources: [
    {
      title: '虚构史料 · 示例志',
      type: 'primary',
      citation: '《示例志·卷一·占位篇》',
      verificationStatus: 'unverified',
      notes: '占位来源，仅用于结构演示，非真实文献。',
    },
    {
      title: '示例研究 · 二手',
      type: 'secondary',
      citation: '占位学者《示例研究》',
      url: 'https://example.invalid/schema-example',
      locator: '第 1 页',
      verificationStatus: 'unverified',
    },
  ],
  role: 'main',
  tags: ['示例', '结构验证'],
  verificationStatus: 'unverified',
  createdAt: '2026-07-24',
  updatedAt: '2026-07-24',
};

/** 虚构旁证示例（字段集合与主镜像一致，内容更简短） */
const schemaExampleWitness: HistoricalCase = {
  id: 'example-witness-fictional',
  title: '虚构示例 · 旁证',
  dilemmaType: '权力与忠诚',
  figure: {
    name: '占·旁证',
    dynasty: '虚构朝代',
  },
  situation: '占位旁证处境。',
  choice: '占位旁证选择。',
  result: '占位旁证结果。',
  cost: '占位旁证代价。',
  sources: [
    {
      title: '虚构旁证史料',
      type: 'primary',
      citation: '《示例志·卷二》',
      verificationStatus: 'unverified',
    },
  ],
  role: 'witness',
  verificationStatus: 'unverified',
  createdAt: '2026-07-24',
  updatedAt: '2026-07-24',
};

export const schemaExample: HistoricalCase = schemaExampleMain;

export const schemaExamples: HistoricalCase[] = [
  schemaExampleMain,
  schemaExampleWitness,
];
