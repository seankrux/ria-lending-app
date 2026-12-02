import { useId } from "react";

const inputCls =
  "w-full rounded-md border border-slate-300 px-3 py-2.5 text-base shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600";
const labelCls = "mb-1 block text-sm font-medium uppercase tracking-wide text-slate-700";

export function BorrowerFields({
  defaults,
}: {
  defaults?: Partial<{
    full_name: string;
    phone: string;
    address: string;
    id_type: string;
    id_number: string;
    notes: string;
  }>;
}) {
  const fieldId = useId();

  return (
    <>
      <div>
        <label htmlFor={`${fieldId}-full-name`} className={labelCls}>Full name *</label>
        <input
          id={`${fieldId}-full-name`}
          name="full_name"
          required
          className={inputCls}
          defaultValue={defaults?.full_name}
        />
      </div>
      <div>
        <label htmlFor={`${fieldId}-phone`} className={labelCls}>Mobile number *</label>
        <input
          id={`${fieldId}-phone`}
          name="phone"
          required
          placeholder="0917 123 4567"
          className={inputCls}
          defaultValue={defaults?.phone}
        />
      </div>
      <div>
        <label htmlFor={`${fieldId}-address`} className={labelCls}>Address</label>
        <input id={`${fieldId}-address`} name="address" className={inputCls} defaultValue={defaults?.address} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${fieldId}-id-type`} className={labelCls}>ID type</label>
          <input
            id={`${fieldId}-id-type`}
            name="id_type"
            placeholder="e.g. UMID, Driver's License"
            className={inputCls}
            defaultValue={defaults?.id_type}
          />
        </div>
        <div>
          <label htmlFor={`${fieldId}-id-number`} className={labelCls}>ID number</label>
          <input
            id={`${fieldId}-id-number`}
            name="id_number"
            className={inputCls}
            defaultValue={defaults?.id_number}
          />
        </div>
      </div>
      <div>
        <label htmlFor={`${fieldId}-notes`} className={labelCls}>Notes</label>
        <textarea id={`${fieldId}-notes`} name="notes" rows={2} className={inputCls} defaultValue={defaults?.notes} />
      </div>
    </>
  );
}
