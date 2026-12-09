import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { can } from "@/lib/server/auth/authorize";
import { getConfig } from "@/lib/server/config";
import { guarded, pageUser } from "@/lib/server/page-guard";
import { displayInstant, displayTime } from "@/lib/shared/format";
import { getIndent } from "@/lib/services/indents";
import { getMeta } from "@/lib/services/masters";
import IndentDetailView from "@/components/indents/IndentDetailView";
import StatusBadge from "@/components/ui/StatusBadge";

type Params = Promise<{ indentNumber: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { indentNumber } = await params;
  return { title: `${decodeURIComponent(indentNumber)} · Organize Indent System` };
}

function Fact({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-[3px] border border-[var(--border)] bg-[var(--surface)]/50 px-3 py-2 ${className ?? ""}`}>
      <dt className="text-[11px] font-bold tracking-wider text-[var(--ink-soft)] uppercase">{label}</dt>
      <dd className="mt-0.5 text-[13.5px] font-medium text-[var(--ink)]">{children}</dd>
    </div>
  );
}

// FR-14, UC-05 (DEC-017): the facts are rendered on the server; actions and
// Draft editing are a client island driven by the server's permission flags.
export default async function IndentDetailPage({ params }: { params: Params }) {
  const user = await pageUser();
  const { indentNumber } = await params;
  const config = getConfig();
  const [indent, meta] = await guarded(() => Promise.all([getIndent(user, decodeURIComponent(indentNumber)), getMeta()]));

  return (
    <div className="mx-auto max-w-[1400px] space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="mono text-2xl font-bold tracking-tight text-[var(--ink)]">{indent.indentNumber}</h1>
          <StatusBadge code={indent.status.code} name={indent.status.name} />
          {!can(user, "indent.edit") && indent.status.isEditable && (
            <span className="rounded-full border border-[var(--border)] bg-[var(--panel)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--ink-soft)]">
              View only
            </span>
          )}
        </div>
        <nav aria-label="Breadcrumb" className="no-print">
          <Link
            href="/indents"
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--border-strong)] bg-[var(--panel)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--grey-soft)]"
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
            All indents
          </Link>
        </nav>
      </div>

      {/* Print header block (DEC-026): visible only when printing. */}
      <div className="print-only mb-2 border-b border-black pb-2">
        <p className="text-sm font-bold">Organize Indent System</p>
        <p className="text-lg font-bold">{indent.indentNumber}</p>
        <p className="text-xs">
          Printed on {displayInstant(new Date().toISOString(), config.appTimezone)} by {user.name}
        </p>
      </div>

      <section className="panel print-area overflow-hidden" aria-label="Indent information">
        <div className="border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
          <h2 className="text-[11.5px] font-bold tracking-wider text-[var(--ink-soft)] uppercase">Indent Details</h2>
        </div>
        <dl className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <Fact label="Indent Type">{indent.indentType.name}</Fact>
          <Fact label="Department">{indent.department?.name ?? "—"}</Fact>
          <Fact label="Date">{indent.indentDate}</Fact>
          <Fact label="Time">{displayTime(indent.indentTime)}</Fact>
          <Fact label="Created By">{indent.createdBy.name}</Fact>
          <Fact label="Created At">{displayInstant(indent.createdAt, config.appTimezone)}</Fact>
          {indent.submittedAt && <Fact label="Submitted At">{displayInstant(indent.submittedAt, config.appTimezone)}</Fact>}
          <Fact label="Remark" className="sm:col-span-2 lg:col-span-4">{indent.remark ?? "—"}</Fact>
        </dl>
      </section>

      <IndentDetailView
        indent={indent}
        meta={meta}
        canExport={can(user, "indent.export")}
        allowDuplicates={config.allowDuplicateItems}
      />
    </div>
  );
}
