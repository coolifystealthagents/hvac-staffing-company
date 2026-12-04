export function WorkflowExample() {
  return (
    <section className="workflow-example" aria-labelledby="workflow-example-title">
      <header>
        <p className="example-label">Illustrative workflow</p>
        <h2 id="workflow-example-title">When a part misses the morning truck</h2>
        <p>A technician has a visit booked. The replacement motor has not arrived.</p>
      </header>
      <ol className="example-stages">
        <li><strong>Parts desk</strong><p>Check the order reference and supplier update. Record what is confirmed.</p></li>
        <li><strong>Dispatch</strong><p>Flag the affected job and identify the dispatcher who can reassign the visit.</p></li>
        <li><strong>Customer desk</strong><p>Once dispatch approves a window, contact the customer and log the response.</p></li>
      </ol>
    </section>
  );
}
