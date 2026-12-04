// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("SegnalazioneScadenzaRup");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("SegnalazioneScadenzaRup");
import { useState } from "react";
import { Button, Dialog, Field, useRow, useTable, type CellProps } from "../floware";

export default function SegnalazioneScadenzaRup({ pageId, rowIndex, value }: CellProps) {__mk();
  const table = useTable(pageId);
  const row = useRow(pageId, rowIndex);
  const [aperto, setAperto] = useState(false);
  const [esito, setEsito] = useState("");
  if (!table || !row) return <span>{value}</span>;
  const presenti = table.column("RUP") >= 0 && table.column("Scadenza") >= 0 && table.column("Affidamento") >= 0;
  const rup = presenti ? row.get("RUP").trim() : "";
  const scadenza = presenti ? row.get("Scadenza").trim() : "";
  const contratto = presenti ? row.get("Affidamento").trim() : "";
  const valido = Boolean(rup && scadenza && contratto);
  const riferimento = contratto + " | " + rup + " | " + scadenza;
  const completato = esito === riferimento;
  return (
    <div className="grid gap-2">
      <span>{value}</span>
      <Button variant="link" disabled={!valido} onClick={() => (__mk(), setAperto(true))}>Segnala al RUP</Button>
      {!valido && <span className="text-sm text-(--mk-muted)">Servono Affidamento, RUP e Scadenza compilati.</span>}
      {completato && <span role="status" className="text-sm text-(--mk-muted)">Segnalazione simulata per {rup}. Nessuna comunicazione inviata.</span>}
      {aperto && (
        <Dialog title="Segnala la scadenza al RUP" onClose={() => (__mk(), setAperto(false))} footer={<><Button variant="secondary" onClick={() => (__mk(), setAperto(false))}>Annulla</Button><Button disabled={!valido} onClick={() => {__mk(); setEsito(riferimento); setAperto(false); }}>Simula segnalazione</Button></>}>
          <div className="grid gap-3">
            <Field label="Contratto">{contratto || "Non indicato"}</Field>
            <Field label="Destinatario RUP">{rup || "Non indicato"}</Field>
            <Field label="Scadenza">{scadenza || "Non indicata"}</Field>
            <p>Si segnala la scadenza del contratto {contratto}, prevista per il {scadenza}.</p>
            <p className="text-sm text-(--mk-muted)">Simulazione: nessun invio reale. Il riscontro resta solo in memoria.</p>
          </div>
        </Dialog>
      )}
    </div>
  );
}
