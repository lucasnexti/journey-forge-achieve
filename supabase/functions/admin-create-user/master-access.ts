// The caller must first pass is_master() using their own JWT (including MFA).
export function masterPromotionRoles(verifiedMaster: boolean): ["admin", "master"] | null {
  return verifiedMaster === true ? ["admin", "master"] : null;
}