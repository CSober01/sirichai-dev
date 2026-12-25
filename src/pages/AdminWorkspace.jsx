import { useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { FileText, FolderOpen, UserRound, Bell, KeyRound, ExternalLink, LogOut, Pencil, Trash2, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import logo from "../assets/logo.svg";
import { blogPosts } from "../data/blogPosts";
import { ProfilePage } from "./ProfilePage";
import { ResetPasswordPage } from "./ResetPasswordPage";
import { AdminArticleForm } from "./AdminArticleForm";
import { DeleteDialog, AdminNotifications } from "./AdminDialogs";
import { adminHeader, adminBody, adminPrimary, adminSecondary, adminField } from "./adminStyles";

const initial = () => ({ articles: blogPosts.map(p => ({ ...p, status: "Published" })), categories: ["Cat", "General", "Inspiration"] });
function readData() {
  try { return JSON.parse(localStorage.getItem("blog-cms")) || initial(); } catch { return initial(); }
}
export function AdminHeading({ title, children }) {
  return <header className={adminHeader}><h1 className="text-2xl font-semibold">{title}</h1>{children}</header>;
}
function AdminSidebar() {
  const items = [["article-management", "Article management", FileText], ["category-management", "Category management", FolderOpen], ["profile", "Profile", UserRound], ["notification", "Notification", Bell], ["reset-password", "Reset password", KeyRound]];
  return <aside className="flex shrink-0 flex-col bg-[#EFEEEB] text-[#43403B] md:sticky md:top-0 md:h-screen md:w-[280px]">
    <div className="px-6 pt-7 pb-8"><img src={logo} alt="hh." className="h-11 w-auto"/><p className="mt-2 text-base text-[#D49A65]">Admin panel</p></div>
    <nav aria-label="Admin navigation" className="flex flex-wrap md:flex-col">
      {items.map(([path, label, Icon]) => <NavLink key={path} to={`/admin/${path}`} className={({ isActive }) => `flex items-center gap-3 px-6 py-4 text-sm ${isActive ? "bg-[#DAD6D1] font-medium text-[#26231E]" : "hover:bg-[#E5E2DD]"}`}><Icon size={19} strokeWidth={1.6}/>{label}</NavLink>)}
    </nav>
    <div className="mt-auto border-t border-[#DAD6D1]">
      <Link to="/" className="flex items-center gap-3 px-6 py-4 text-sm hover:bg-[#E5E2DD]"><ExternalLink size={18}/> hh. website</Link>
      <Link to="/login" className="flex items-center gap-3 border-t border-[#DAD6D1] px-6 py-4 text-sm hover:bg-[#E5E2DD]"><LogOut size={18}/> Log out</Link>
    </div>
  </aside>;
}
function Table({ headings, children }) {
  return <div className="overflow-x-auto rounded-lg border border-[#DAD6D1]"><table className="w-full border-collapse text-left text-sm"><thead><tr>{headings.map(h => <th key={h} className="bg-[#F5F4F2] px-5 py-3 font-medium">{h}</th>)}</tr></thead><tbody className="[&>tr:nth-child(odd)]:bg-[#F5F4F2] [&>tr:nth-child(even)]:bg-[#EFEEEB]">{children}</tbody></table></div>;
}
function Actions({ edit, remove }) {
  return <div className="flex justify-end gap-3"><Link to={edit} aria-label="Edit" className="p-1 text-[#75716B] hover:text-[#26231E]"><Pencil size={16}/></Link><button type="button" aria-label="Delete" onClick={remove} className="p-1 text-[#75716B] hover:text-red-700"><Trash2 size={16}/></button></div>;
}
function SearchField({ value, onChange, label }) {
  return <label className="relative block w-full sm:max-w-[360px]"><Search size={17} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#75716B]"/><input type="search" aria-label={label} placeholder="Search..." className={`${adminField} pl-10`} value={value} onChange={e => onChange(e.target.value)}/></label>;
}
function ArticleList({ data, remove }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const rows = data.articles.filter(a => a.title.toLowerCase().includes(query.toLowerCase()) && (!status || a.status === status) && (!category || a.category === category));
  return <><AdminHeading title="Article management"><Link className={adminPrimary} to="/admin/article-management/create"><Plus size={16}/> Create article</Link></AdminHeading>
    <div className={adminBody}><div className="mb-3 flex flex-wrap items-center gap-3"><SearchField value={query} onChange={setQuery} label="Search articles"/>
      <div className="ml-auto flex gap-3"><select aria-label="Status" className={`${adminField} w-[150px]`} value={status} onChange={e => setStatus(e.target.value)}><option value="">Status</option><option>Published</option><option>Draft</option></select>
      <select aria-label="Category" className={`${adminField} w-[150px]`} value={category} onChange={e => setCategory(e.target.value)}><option value="">Category</option>{data.categories.map(c => <option key={c}>{c}</option>)}</select></div></div>
      <Table headings={["Article title", "Category", "Status", ""]}>{rows.map(a => <tr key={a.id}><td className="max-w-md px-5 py-4 font-medium">{a.title}</td><td className="px-5 py-4">{a.category || "—"}</td><td className="px-5 py-4"><span className={a.status === "Published" ? "whitespace-nowrap text-[#15966B]" : "whitespace-nowrap text-[#75716B]"}>• {a.status}</span></td><td className="px-4 py-4"><Actions edit={`/admin/article-management/edit/${a.id}`} remove={() => remove("article", a.id)}/></td></tr>)}{!rows.length && <tr><td colSpan={4} className="p-5">No articles found.</td></tr>}</Table>
    </div></>;
}
function CategoryList({ data, remove }) {
  const [query, setQuery] = useState("");
  const rows = data.categories.filter(c => c.toLowerCase().includes(query.toLowerCase()));
  return <><AdminHeading title="Category management"><Link className={adminPrimary} to="/admin/category-management/create"><Plus size={16}/> Create category</Link></AdminHeading>
    <div className={adminBody}><div className="mb-3"><SearchField value={query} onChange={setQuery} label="Search categories"/></div>
    <Table headings={["Category", ""]}>{rows.map(c => <tr key={c}><td className="px-5 py-4 font-medium">{c}</td><td className="px-5 py-4"><Actions edit={`/admin/category-management/edit/${encodeURIComponent(c)}`} remove={() => remove("category", c)}/></td></tr>)}{!rows.length && <tr><td colSpan={2} className="p-5">No categories found.</td></tr>}</Table></div></>;
}
function CategoryForm({ data, save }) {
  const { categoryId } = useParams();
  const [name, setName] = useState(categoryId || "");
  const navigate = useNavigate();
  const submit = e => { e.preventDefault(); const value = name.trim(); if (!value) return; if (data.categories.some(c => c.toLowerCase() === value.toLowerCase() && c !== categoryId)) { toast.error("Category already exists."); return; } save("category", value, categoryId); toast.success(categoryId ? "Edit category" : "Create category", { description: categoryId ? "Category has been successfully updated." : "Category has been successfully created." }); navigate("/admin/category-management"); };
  return <form onSubmit={submit}><AdminHeading title={categoryId ? "Edit category" : "Create category"}><div className="flex gap-2"><Link className={adminSecondary} to="/admin/category-management">Cancel</Link><button className={adminPrimary}>Save</button></div></AdminHeading>
    <div className={adminBody}><label className="block max-w-md text-sm">Category name<input type="text" required className={`${adminField} mt-2`} placeholder="Category name" value={name} onChange={e => setName(e.target.value)}/></label></div></form>;
}
export function AdminWorkspace({ profile, onSave }) {
  const [data, setData] = useState(readData);
  const [pendingDelete, setPendingDelete] = useState(null);
  const update = next => { setData(next); try { localStorage.setItem("blog-cms", JSON.stringify(next)); } catch { toast.error("Could not save to browser storage."); } };
  const save = (kind, value, original) => {
    if (kind === "article") update({ ...data, articles: data.articles.some(a => a.id === value.id) ? data.articles.map(a => a.id === value.id ? value : a) : [...data.articles, value] });
    else update({ ...data, categories: original ? data.categories.map(c => c === original ? value : c) : [...data.categories, value], articles: data.articles.map(a => a.category === original ? { ...a, category: value } : a) });
  };
  const remove = (kind, value) => {
    if (kind === "category" && data.articles.some(a => a.category === value)) { toast.error("This category is used by an article."); return; }
    setPendingDelete({ kind, value });
  };
  const confirmDelete = () => {
    const { kind, value } = pendingDelete;
    update(kind === "article" ? { ...data, articles: data.articles.filter(a => a.id !== value) } : { ...data, categories: data.categories.filter(c => c !== value) });
    toast.success(kind === "article" ? "Delete article" : "Delete category", { description: `${kind === "article" ? "Article" : "Category"} has been successfully deleted.` }); setPendingDelete(null);
  };
  return <main className="min-h-screen bg-[#F9F8F6] text-[#26231E] md:flex"><AdminSidebar/><div className="min-w-0 flex-1"><Routes>
    <Route index element={<Navigate to="/admin/article-management" replace/>}/>
    <Route path="article-management" element={<ArticleList data={data} remove={remove}/>}/>
    <Route path="article-management/create" element={<AdminArticleForm data={data} save={value => save("article", value)}/>}/>
    <Route path="article-management/edit/:postId" element={<AdminArticleForm data={data} save={value => save("article", value)}/>}/>
    <Route path="category-management" element={<CategoryList data={data} remove={remove}/>}/>
    <Route path="category-management/create" element={<CategoryForm data={data} save={save}/>}/>
    <Route path="category-management/edit/:categoryId" element={<CategoryForm data={data} save={save}/>}/>
    <Route path="profile" element={<><AdminHeading title="Profile"><button type="submit" form="admin-profile-form" className={adminPrimary}>Save</button></AdminHeading><div className={adminBody}><ProfilePage profile={profile} onSave={onSave} embedded/></div></>}/>
    <Route path="reset-password" element={<><AdminHeading title="Reset password"><button type="submit" form="reset-password-form" className={adminPrimary}>Reset password</button></AdminHeading><div className={adminBody}><ResetPasswordPage embedded/></div></>}/>
    <Route path="notification" element={<><AdminHeading title="Notification"/><div className={adminBody}><AdminNotifications/></div></>}/>
    <Route path="*" element={<p className={adminBody}>Page not found.</p>}/>
  </Routes></div>{pendingDelete && <DeleteDialog kind={pendingDelete.kind} onCancel={() => setPendingDelete(null)} onConfirm={confirmDelete}/>}</main>;
}



