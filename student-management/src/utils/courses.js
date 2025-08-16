export const COURSE_POOL = ["B.Tech", "B.Sc", "MBA", "MCA", "BCA", "B.Com"];

export function assignCourse(index = 0) {
  return COURSE_POOL[index % COURSE_POOL.length];
}

export const STATUS_POOL = ["Active", "Inactive"];
export function assignStatus(index = 0) {
  return STATUS_POOL[index % STATUS_POOL.length];
}