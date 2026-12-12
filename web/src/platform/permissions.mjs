import { STAFF_ROLES } from "../shared/domain.mjs";

export const ALL_ROLES = ["STU", "PAR", "TEA", ...STAFF_ROLES];

// Who may do what in the operator workspace. Enforced on the server by every staff route.
export const CAN = {
  enterStaff: STAFF_ROLES,
  managePeople: ["ADM"],
  inviteStaff: ["ADM"],
  readAudit: ["ADM"],
  grantAccess: ["ADM"],
  handleMoney: ["FIN", "ADM"],
};

export const STAFF_PAGES = {
  home: { path: "/staff", roles: CAN.enterStaff, title: "navOverview" },
  people: { path: "/staff/people", roles: CAN.managePeople, title: "navPeople" },
  finance: { path: "/staff/finance", roles: CAN.handleMoney, title: "navFinance" },
  invites: { path: "/staff/invites", roles: CAN.inviteStaff, title: "navInvites" },
  audit: { path: "/staff/audit", roles: CAN.readAudit, title: "navAudit" },
};

// Flash messages a redirect may carry back to a staff page.
export const STAFF_NOTICES = ["accessGranted", "confirmedOk", "rejectedOk", "statusSaved", "linkRevoked"];
