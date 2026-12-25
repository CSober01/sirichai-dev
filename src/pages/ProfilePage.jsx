import { useState } from "react";
import { UserRound, ImagePlus } from "lucide-react";
import { toast } from "sonner";
import { buttonVariants } from "../components/ui/button";

export function ProfilePage({ profile, onSave, embedded = false }) {
  const [form, setForm] = useState(profile);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const upload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) { toast.error("Choose an image under 2 MB."); e.target.value = ""; return; }
    const reader = new FileReader();
    reader.onload = () => setForm((current) => ({ ...current, avatar: String(reader.result) }));
    reader.onerror = () => toast.error("Could not read the image.");
    reader.readAsDataURL(file);
  };
  const submit = (e) => { e.preventDefault(); onSave(form); embedded ? toast.success("Update profile", { description: "Profile has been successfully updated." }) : toast.success("Profile updated successfully."); };
  const input = "mt-2 w-full rounded-lg border border-[#DAD6D1] bg-white px-4 py-3 outline-none focus:border-[#75716B]";
  return <section>
    {!embedded && <h2 className="text-2xl font-semibold">Profile</h2>}
    {!embedded && <p className="mt-1 text-sm text-[#75716B]">Manage your personal information.</p>}
    <form id={embedded ? "admin-profile-form" : undefined} onSubmit={submit} className="space-y-5">
      <div className="flex items-center gap-4">
        {form.avatar ? <img src={form.avatar} alt="Profile" className="size-20 rounded-full object-cover" /> : <div className="grid size-20 place-items-center rounded-full bg-[#EFEEEB] text-[#75716B]"><UserRound size={36} /></div>}
        <label className={buttonVariants({ variant: "secondary", className: "cursor-pointer !px-4" })}><ImagePlus size={17} /> Upload photo<input className="sr-only" type="file" accept="image/*" onChange={upload} /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {[["name", "Name", "text"], ["username", "Username", "text"], ["email", "Email", "email"]].map(([name, label, type]) => <label key={name} className="block text-sm font-medium">{label}<input className={input} name={name} type={type} value={form[name]} onChange={update} required /></label>)}
      </div>
      <label className="block text-sm font-medium">Bio<textarea className={input} name="bio" rows={3} value={form.bio} onChange={update} /></label>
      {!embedded && <button className={buttonVariants()} type="submit">Save changes</button>}
    </form>
  </section>;
}


