type En = typeof import("../messages/en.json");
type Es = typeof import("../messages/es.json");

type MutuallyAssignable<A, B> = [A] extends [B]
  ? [B] extends [A]
    ? true
    : false
  : false;

/** Fails type-checking when messages/en.json and messages/es.json keys diverge. */
export const messagesInSync: MutuallyAssignable<En, Es> = true;
