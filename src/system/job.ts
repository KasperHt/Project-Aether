// src/system/job.ts

import type { JobId } from "../types/game";

/**
 * 当前玩家职业（全局单例状态）
 * 注意：这是策划Demo版本，不引入复杂状态管理
 */
let currentJob: JobId = "warrior";

/**
 * 获取当前职业
 */
export function getCurrentJob(): JobId {
  return currentJob;
}

/**
 * 设置当前职业
 */
export function setCurrentJob(job: JobId) {
  currentJob = job;
}

/**
 * 判断是否已选择职业
 */
export function hasJobSelected(): boolean {
  return currentJob !== undefined && currentJob !== null;
}

/**
 * 重置职业（用于Demo测试）
 */
export function resetJob() {
  currentJob = "warrior";
}