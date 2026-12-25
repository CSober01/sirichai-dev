import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button";

export function DeleteDialog({ kind, onCancel, onConfirm }) {
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);
  return <dialog ref={dialog} onCancel={onCancel} className="m-auto w-[min(90vw,420px)] rounded-xl bg-white p-6 text-[#26231E] shadow-xl backdrop:bg-black/40">
    <h2 className="text-xl font-semibold">Delete {kind}?</h2>
    <p className="mt-2 text-[#75716B]">Please confirm this action.</p>
    <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={onCancel} className={buttonVariants({ variant: "secondary", className: "!px-4" })}>Cancel</button><button type="button" onClick={onConfirm} className={buttonVariants({ className: "!px-4" })}>Delete</button></div>
  </dialog>;
}

export function AdminNotifications() {
  const items = [
    ["Article workspace", "Review your articles and drafts.", "/admin/article-management"],
    ["Category workspace", "Review your categories.", "/admin/category-management"],
  ];
  return <section><div className="space-y-3">{items.map(([title, message, path]) => <div key={title} className="flex items-center justify-between gap-4 rounded-lg border border-[#DAD6D1] p-4"><div><p className="font-semibold">{title}</p><p className="mt-1 text-sm text-[#75716B]">{message}</p></div><Link to={path} className={buttonVariants({ variant: "secondary", className: "!px-4" })}>View</Link></div>)}</div></section>;
}


