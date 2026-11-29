import { DataTable, DevKeyCell, EnvironmentCell, InputCell, NumberCell, OpenButton, TextCell, type Column } from "@onehub/ds";
import type { ActiveRow } from "./data";

interface ActiveTranslationsTableProps {
  rows: ActiveRow[];
  onChange: (id: string, patch: Partial<ActiveRow>) => void;
  onCopyKey: (devKey: string) => void;
  onOpen: (row: ActiveRow) => void;
}

export function ActiveTranslationsTable({ rows, onChange, onCopyKey, onOpen }: ActiveTranslationsTableProps) {
  const columns: Column<ActiveRow>[] = [
    { key: "no", header: "Sr. No.", width: "2xs", headerCentered: true, cell: (_row, index) => <NumberCell>{index + 1}</NumberCell> },
    {
      key: "devKey",
      header: "Developer key",
      width: "lg",
      cell: (row) => <DevKeyCell devKey={row.devKey} flag={row.flag} onCopy={() => onCopyKey(row.devKey)} />,
    },
    { key: "source", header: "English SourceText", width: "lg", cell: (row) => <TextCell lines={2}>{row.source}</TextCell> },
    {
      key: "local",
      header: "Local Language",
      width: "lg",
      cell: (row) => (
        <InputCell
          ariaLabel={`Local language for ${row.devKey}`}
          value={row.local}
          onChange={(local) => onChange(row.id, { local })}
        />
      ),
    },
    {
      key: "preProd",
      header: "Apply on Pre-Prod Env",
      width: "env",
      cell: (row) => (
        <EnvironmentCell
          environment="Pre-Prod"
          ariaLabel={`Apply ${row.devKey} on Pre-Prod`}
          checked={row.preProd}
          locked={row.lockedPreProd}
          onChange={(preProd) => onChange(row.id, { preProd })}
        />
      ),
    },
    {
      key: "prod",
      header: "Apply on Prod Env",
      width: "env",
      cell: (row) => (
        <EnvironmentCell
          environment="Prod"
          ariaLabel={`Apply ${row.devKey} on Prod`}
          checked={row.prod}
          locked={row.lockedProd}
          onChange={(prod) => onChange(row.id, { prod })}
        />
      ),
    },
    {
      key: "action",
      header: "Action",
      width: "xs",
      cell: (row) => <OpenButton label={`Open ${row.devKey}`} onClick={() => onOpen(row)} />,
    },
  ];

  return <DataTable ariaLabel="Active translations" columns={columns} rows={rows} getRowKey={(row) => row.id} />;
}
