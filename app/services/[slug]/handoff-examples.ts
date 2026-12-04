type HandoffExample = {
  title: string;
  request: string;
  action: string;
  handoff: string;
  routine: string;
  review: string;
};

export const handoffExamples: Readonly<Partial<Record<string, HandoffExample>>> = {
  "dispatch-support": {
    "title": "A delayed visit affects the next appointment",
    "request": "A technician reports that the current visit will run late. The next customer has a narrow access window and the board still shows the original arrival time.",
    "action": "Record the technician’s update, check the affected appointment and access notes, and bring the conflict to the dispatcher. After the dispatcher approves a plan, update the board and send the approved notice.",
    "handoff": "The dispatcher can see who approved the change, which customer received an update, and which visit still needs a confirmed arrival window.",
    "routine": "Reconcile open work orders with technician updates before the next shift takes over the board.",
    "review": "Review repeated missed windows with the dispatch lead to identify missing access notes or unrealistic scheduling assumptions."
  },
  "maintenance-plan-support": {
    "title": "A renewal and a service visit cross paths",
    "request": "A customer renews a maintenance plan while a seasonal visit is being scheduled. The account still shows the old end date and an unconfirmed visit entitlement.",
    "action": "Match the renewal record to the account, flag the dates for the plan owner, and hold any promise about covered visits until the owner confirms the entitlement.",
    "handoff": "The office receives the renewal reference, the outstanding coverage question, and a linked scheduling task ready for the approved visit.",
    "routine": "Compare upcoming plan visits with current account records before sending appointment reminders.",
    "review": "Review unresolved renewals and unbooked eligible visits with the plan administrator to agree on the next contact."
  },
  "estimate-follow-up": {
    "title": "A customer asks to substitute equipment",
    "request": "A customer replies to an estimate reminder asking whether a different unit would cost less. An automated reminder is still due to go out.",
    "action": "Record the request in the customer’s words, pause the reminder under the office procedure, and assign the question to the estimator. Keep the original approved estimate attached.",
    "handoff": "The estimator receives the requested change and the last customer contact. The next follow-up is scheduled against the approved revision or the estimator’s response.",
    "routine": "Check replied estimates before sending a new batch of reminders and log each next action.",
    "review": "Review aged estimates by reason so the estimator can distinguish unanswered quotes from requests awaiting technical input."
  },
  "customer-service": {
    "title": "A customer calls back about an existing visit",
    "request": "A caller describes an issue they believe relates to yesterday’s service visit. A second work order would separate their account of the problem from the original job.",
    "action": "Locate the visit, record the caller’s description, and follow the office’s approved escalation script. Route technical or urgent questions immediately to the appropriate qualified contact.",
    "handoff": "The service lead receives the original job reference, the customer’s wording, and the contact history in one place before deciding the next step.",
    "routine": "Check open callbacks for a named owner and a promised contact window at shift handoff.",
    "review": "Review repeated callbacks with the service lead to identify missing instructions in the approved intake script."
  },
  "parts-warranty-admin": {
    "title": "A replacement part has two identifiers",
    "request": "A supplier acknowledgment lists a different part number from the work order. The technician needs the discrepancy resolved before the installation visit.",
    "action": "Attach both references, compare the purchase and warranty records, and send the mismatch to the parts owner. Leave compatibility and coverage decisions with the authorized reviewer.",
    "handoff": "The office gets the supplier response, the work-order link, and the outstanding decision before anyone confirms the part or reschedules the visit.",
    "routine": "Match incoming supplier updates to open parts requests and flag shipments with incomplete identifiers.",
    "review": "Review aging claims and unconfirmed orders with the parts lead so each has a documented next action."
  },
  "hvac-bookkeeping-support": {
    "title": "A supplier invoice spans two jobs",
    "request": "A vendor invoice covers materials used on two work orders, but only one job number appears on the invoice. The bookkeeper needs the split confirmed before posting.",
    "action": "Gather the invoice, purchase order, and job references, flag the missing allocation, and request direction from the finance owner. Keep the original amount and source visible.",
    "handoff": "The bookkeeper receives a review packet showing the linked jobs and unresolved split. Approved coding can then be recorded with its supporting evidence.",
    "routine": "Match new invoices to source documents and separate unmatched items from those ready for bookkeeping review.",
    "review": "Review repeated missing job numbers with purchasing so future invoices arrive with the right references."
  },
  "installation-coordination": {
    "title": "An installation is booked before access is confirmed",
    "request": "The equipment delivery is scheduled, but the building contact has not confirmed access to the installation area. The crew calendar still shows the visit as ready.",
    "action": "Collect the delivery update, site contact, and outstanding access requirement. Flag the scheduling conflict for the installation lead before sending any final confirmation.",
    "handoff": "The lead gets a readiness summary covering delivery, site access, and crew timing. Once a decision is made, the approved update goes to the affected contacts.",
    "routine": "Check upcoming installs for missing access confirmations, outstanding deliveries, and unacknowledged schedule changes.",
    "review": "Review recently delayed jobs with the installation lead to improve the pre-visit checklist."
  },
  "service-agreement-administration": {
    "title": "A site is added to a multi-location agreement",
    "request": "A customer sends a new service address, but the signed agreement lists only the existing locations. A visit request has already arrived for the new site.",
    "action": "Link the request to the account, check the current agreement and amendments, and flag the missing site for the agreement owner. Hold any coverage representation pending confirmation.",
    "handoff": "The owner receives the site request, the signed scope, and the scheduling dependency. The location register is updated only after the approved decision.",
    "routine": "Reconcile new site and contact requests against the current agreement register before booking covered work.",
    "review": "Review unsigned amendments and upcoming renewal dates with the agreement owner so open terms stay visible."
  }
};
