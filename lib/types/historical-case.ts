/**
 * 历史困境案例数据结构
 *
 * 定义"以史为鉴"项目中经过核验的历史困境案例的结构化类型。
 * 案例数据位于 cases/ 目录，第一版采用 TypeScript 直接编写，
 * 不引入运行时校验依赖。字段含义与填写规范见 cases/SCHEMA.md。
 */

/** 史料核验状态 */
export type VerificationStatus =
  /** 未核验：尚未进入核验流程 */
  | 'unverified'
  /** 已初审：经过初步核对，但未最终确认 */
  | 'reviewed'
  /** 已核验：通过核验流程，可作为正式案例使用 */
  | 'verified'
  /** 存在史料争议：史学界对该史料存在明显分歧 */
  | 'disputed';

/** 案例角色：主历史镜像 / 旁证 */
export type CaseRole = 'main' | 'witness';

/**
 * ISO 8601 日期字符串。
 * 推荐格式："YYYY-MM-DD"（如 "2026-07-24"），
 * 或带时区的完整时间 "YYYY-MM-DDTHH:mm:ss+08:00"。
 * 仅作为类型别名，不做运行时格式校验。
 */
export type ISODateString = string;

/** 历史人物 */
export interface HistoricalFigure {
  /** 人物姓名 */
  name: string;
  /** 朝代，如 "汉"、"唐"、"北宋" */
  dynasty: string;
  /** 年代或在位区间，自由文本，如 "前 206–前 195" 或 "贞观元年" */
  era?: string;
}

/** 史料来源 */
export interface HistoricalSource {
  /** 史料或文献名称 */
  title: string;
  /** 来源类型：一手史料（primary）/ 二手研究（secondary） */
  type: 'primary' | 'secondary';
  /** 规范引用，如书名、卷次、篇目 */
  citation: string;
  /** 可访问链接（可选） */
  url?: string;
  /** 定位信息，如页码、卷次、章节（可选） */
  locator?: string;
  /** 该条史料的核验状态 */
  verificationStatus: VerificationStatus;
  /** 备注（可选） */
  notes?: string;
}

/**
 * 历史困境案例
 *
 * 主镜像（role: 'main'）与旁证（role: 'witness'）共用此结构。
 * 旁证各字段内容可更加简短，但不另立 Schema，避免双套维护。
 */
export interface HistoricalCase {
  /** 案例唯一 ID，建议使用 kebab-case */
  id: string;
  /** 案例标题，简短概括该历史困境 */
  title: string;
  /**
   * 困境类型。
   * 第一版使用 string，不锁定为固定枚举，避免凭空限定分类体系。
   * 未来应升级为受控分类词表（见 cases/SCHEMA.md）。
   */
  dilemmaType: string;
  /** 历史人物 */
  figure: HistoricalFigure;
  /** 处境：当事人所处的困境背景 */
  situation: string;
  /** 选择：当事人作出的关键抉择 */
  choice: string;
  /** 结果：该选择的直接后果 */
  result: string;
  /** 代价：当事人或其群体承受的代价 */
  cost: string;
  /** 史料来源，至少 1 条 */
  sources: HistoricalSource[];
  /** 案例角色：主镜像（main）/ 旁证（witness） */
  role: CaseRole;
  /** 语义检索辅助标签（可选） */
  tags?: string[];
  /** 案例整体核验状态，通常取 sources 中最低核验状态 */
  verificationStatus: VerificationStatus;
  /** 创建日期，ISO 8601 字符串 */
  createdAt: ISODateString;
  /** 最近更新日期，ISO 8601 字符串 */
  updatedAt: ISODateString;
}
