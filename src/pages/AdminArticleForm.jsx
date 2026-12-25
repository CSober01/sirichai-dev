import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { adminHeader, adminBody, adminPrimary, adminSecondary, adminField } from "./adminStyles";

export function AdminArticleForm({ data, save }) {
  const { postId } = useParams();
  const article = data.articles.find(item => String(item.id) === postId);
  const [form, setForm] = useState(article || { title: "", category: "", author: "Thompson P.", description: "", content: "", image: "", status: "Draft" });
  const navigate = useNavigate();
  const change = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  const upload = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 1024 * 1024) { toast.error("Choose an image under 1 MB."); e.target.value = ""; return; }
    const reader = new FileReader();
    reader.onload = () => setForm(current => ({ ...current, image: String(reader.result) }));
    reader.onerror = () => toast.error("Could not read the image.");
    reader.readAsDataURL(file);
  };
  if (postId && !article) return <p className={adminBody}>Article not found.</p>;
  const submit = e => {
    e.preventDefault();
    const status = e.nativeEvent.submitter?.value || "Published";
    save({ ...form, title: form.title.trim() || "Untitled draft", status, id: article?.id || crypto.randomUUID(), date: article?.date || new Date().toISOString() });
    toast.success(status === "Draft" ? "Save draft" : "Publish article", { description: status === "Draft" ? "Article has been successfully saved as draft." : "Article has been successfully published." });
    navigate("/admin/article-management");
  };
  return <form onSubmit={submit}>
    <header className={adminHeader}><h1 className="text-2xl font-semibold">{article ? "Edit article" : "Create article"}</h1>
      <div className="flex flex-wrap gap-2"><button type="submit" value="Draft" formNoValidate className={adminSecondary}>Save as draft</button><button type="submit" value="Published" className={adminPrimary}>Save and publish</button></div>
    </header>
    <div className={`${adminBody} space-y-5 text-sm`}>
      <div><p className="mb-2">Thumbnail image</p><div className="flex flex-wrap items-end gap-4">
        <div className="grid h-52 w-full max-w-[400px] place-items-center overflow-hidden rounded-lg bg-[#EFEEEB] text-[#75716B]">{form.image ? <img src={form.image} alt="Thumbnail preview" className="h-full w-full object-cover"/> : <ImageIcon size={28} strokeWidth={1.5}/>}</div>
        <label className={`${adminSecondary} cursor-pointer`}>Upload thumbnail image<input type="file" accept="image/*" className="sr-only" onChange={upload}/></label>
      </div></div>
      <label className="block max-w-[400px]">Category<select name="category" required className={`${adminField} mt-2`} value={form.category} onChange={change}><option value="">Select category</option>{data.categories.map(c => <option key={c}>{c}</option>)}</select></label>
      <label className="block max-w-[400px] text-[#75716B]">Author name<input type="text" value={form.author} disabled className={`${adminField} mt-2 bg-[#EFEEEB]`}/></label>
      <label className="block">Title<input type="text" name="title" required placeholder="Article title" className={`${adminField} mt-2`} value={form.title} onChange={change}/></label>
      <label className="block">Introduction (max 120 letters)<textarea name="description" required maxLength={120} placeholder="Introduction" className={`${adminField} mt-2`} rows={3} value={form.description} onChange={change}/></label>
      <label className="block">Content<textarea name="content" required placeholder="Content" className={`${adminField} mt-2 min-h-64`} rows={12} value={form.content} onChange={change}/></label>
      <Link className={adminSecondary} to="/admin/article-management">Cancel</Link>
    </div>
  </form>;
}

