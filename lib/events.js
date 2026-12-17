import { prisma } from "./prisma.js";

export const MOMBASA_EVENT_CODE = "ACFMombasa2026";
export const UGANDA_EVENT_CODE = "ACFUganda2027";

export async function getEventByCode(code) {
  return prisma.event_tbl.findUnique({
    where: { code },
  });
}

export async function getLiveRegistrationEvent() {
  const uganda = await prisma.event_tbl.findFirst({
    where: { code: UGANDA_EVENT_CODE, isActive: true },
  });
  if (uganda) return uganda;

  return prisma.event_tbl.findFirst({
    where: { isActive: true },
    orderBy: { event_id: "desc" },
  });
}
