// import React, { useMemo, useState, useEffect } from "react";

// // Contact types
// type Contact = {
//   id: string;
//   name: string;
//   email?: string;
//   phone?: string;
//   company?: string;
//   title?: string;
//   notes?: string;
//   tags?: string[];
// };

// // --- Utilities ---
// const uid = () => Math.random().toString(36).slice(2, 9);
// const initials = (name: string) =>
//   name
//     .split(" ")
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((p) => p[0]?.toUpperCase())
//     .join("") || "?";

// const validateEmail = (v?: string) =>
//   !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
// const validatePhone = (v?: string) =>
//   !v || /^[+]?[(]?[0-9]{1,4}[)]?[-\s0-9]{5,}$/.test(v);

// // Seed data
// const seed: Contact[] = [
//   {
//     id: uid(),
//     name: "Ada Lovelace",
//     email: "ada@analytical.org",
//     phone: "+44 20 7123 4567",
//     company: "Analytical Engine",
//     title: "Researcher",
//     notes: "VIP – prefers email.",
//     tags: ["vip", "partner"],
//   },
//   {
//     id: uid(),
//     name: "Alan Turing",
//     email: "alan@bletchley.uk",
//     phone: "+44 7300 000 001",
//     company: "Bletchley Park",
//     title: "Mathematician",
//     notes: "Okay with calls after 2pm.",
//     tags: ["internal"],
//   },
//   {
//     id: uid(),
//     name: "Grace Hopper",
//     email: "grace@navy.mil",
//     phone: "+1 (202) 555-0119",
//     company: "US Navy",
//     title: "Rear Admiral",
//     notes: "Send agenda before meetings.",
//     tags: ["enterprise", "us"],
//   },
// ];

// // Toast component (simple)
// const Toast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => {
//   useEffect(() => {
//     const t = setTimeout(onClose, 2500);
//     return () => clearTimeout(t);
//   }, [onClose]);
//   return (
//     <div className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-gray-900 text-white px-4 py-2 shadow-lg">
//       {message}
//     </div>
//   );
// };

// // Tag chip
// const Tag: React.FC<{ label: string; onRemove?: () => void }> = ({ label, onRemove }) => (
//   <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
//     #{label}
//     {onRemove && (
//       <button className="ml-1 rounded-full p-0.5 hover:bg-gray-200" onClick={onRemove} aria-label={`Remove ${label}`}>
//         ×
//       </button>
//     )}
//   </span>
// );

// // Contact list item
// const ListItem: React.FC<{
//   c: Contact;
//   active: boolean;
//   onSelect: () => void;
// }> = ({ c, active, onSelect }) => (
//   <button
//     onClick={onSelect}
//     className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${
//       active ? "bg-gray-100" : "hover:bg-gray-50"
//     }`}
//   >
//     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-sm font-semibold text-white shadow">
//       {initials(c.name)}
//     </div>
//     <div className="min-w-0">
//       <div className="truncate font-medium text-gray-900">{c.name}</div>
//       <div className="truncate text-xs text-gray-500">{c.email || "—"}</div>
//     </div>
//   </button>
// );

// // Main component
// export default function ContactUI() {
//   const [contacts, setContacts] = useState<Contact[]>(seed);
//   const [query, setQuery] = useState("");
//   const [selectedId, setSelectedId] = useState<string | null>(seed[0]?.id ?? null);
//   const [toast, setToast] = useState<string>("");
//   const [editing, setEditing] = useState<Contact | null>(null);
//   const [adding, setAdding] = useState<boolean>(false);

//   const filtered = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return contacts;
//     return contacts.filter((c) =>
//       [c.name, c.email, c.company, c.phone, c.title, c.notes]
//         .filter(Boolean)
//         .some((v) => String(v).toLowerCase().includes(q))
//     );
//   }, [contacts, query]);

//   const selected = contacts.find((c) => c.id === selectedId) || filtered[0] || null;

//   useEffect(() => {
//     if (!selected && filtered[0]) setSelectedId(filtered[0].id);
//   }, [filtered, selected]);

//   const startEdit = (c: Contact) => setEditing({ ...c });
//   const cancelEdit = () => setEditing(null);
//   const onField = (k: keyof Contact, v: string) => setEditing((e) => (e ? { ...e, [k]: v } : e));

//   const save = () => {
//     if (!editing) return;
//     if (!editing.name.trim()) return setToast("Name is required");
//     if (!validateEmail(editing.email)) return setToast("Invalid email format");
//     if (!validatePhone(editing.phone)) return setToast("Invalid phone format");

//     setContacts((prev) => prev.map((c) => (c.id === editing.id ? editing : c)));
//     setToast("Saved");
//     setEditing(null);
//   };

//   const remove = (id: string) => {
//     setContacts((prev) => prev.filter((c) => c.id !== id));
//     setSelectedId((cur) => (cur === id ? null : cur));
//     setToast("Deleted");
//   };

//   const addBlank = () => {
//     const c: Contact = { id: uid(), name: "New Contact", tags: [] };
//     setContacts((prev) => [c, ...prev]);
//     setSelectedId(c.id);
//     setEditing({ ...c });
//     setAdding(true);
//   };

//   const addTag = (t: string) => setEditing((e) => (e ? { ...e, tags: Array.from(new Set([...(e.tags || []), t])) } : e));
//   const removeTag = (t: string) => setEditing((e) => (e ? { ...e, tags: (e.tags || []).filter((x) => x !== t) } : e));

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 p-4 sm:p-6">
//       <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
//         {/* Left: List */}
//         <section className="lg:col-span-1">
//           <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
//             <header className="mb-3 flex items-center justify-between gap-2">
//               <h1 className="text-lg font-semibold">Contacts</h1>
//               <button
//                 onClick={addBlank}
//                 className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white shadow hover:bg-black/90"
//               >
//                 + Add
//               </button>
//             </header>
//             <div className="mb-3">
//               <input
//                 value={query}
//                 onChange={(e) => setQuery(e.target.value)}
//                 placeholder="Search name, email, company…"
//                 className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900"
//               />
//             </div>
//             <div className="max-h-[70vh] overflow-auto pr-1">
//               {filtered.length === 0 && (
//                 <div className="py-10 text-center text-sm text-gray-500">No contacts found</div>
//               )}
//               <ul className="space-y-1">
//                 {filtered.map((c) => (
//                   <li key={c.id}>
//                     <ListItem
//                       c={c}
//                       active={c.id === selected?.id}
//                       onSelect={() => setSelectedId(c.id)}
//                     />
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </section>

//         {/* Right: Detail / Form */}
//         <section className="lg:col-span-2">
//           <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
//             {!selected ? (
//               <div className="flex h-[60vh] items-center justify-center text-gray-500">Select or add a contact</div>
//             ) : (
//               <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
//                 {/* Summary */}
//                 <div className="md:col-span-2">
//                   <div className="flex items-center gap-4">
//                     <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-lg font-semibold text-white shadow">
//                       {initials((editing?.id === selected.id ? editing.name : selected.name) || "?")}
//                     </div>
//                     <div>
//                       <h2 className="text-xl font-semibold">
//                         {editing?.id === selected.id ? editing.name : selected.name}
//                       </h2>
//                       <p className="text-sm text-gray-500">
//                         {(editing?.id === selected.id ? editing.title : selected.title) || "—"}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-4 flex flex-wrap gap-2">
//                     {(editing?.id === selected.id ? editing.tags : selected.tags)?.map((t) => (
//                       <Tag key={t} label={t} onRemove={editing ? () => removeTag(t) : undefined} />
//                     )) || null}
//                   </div>

//                   {!editing && (
//                     <div className="mt-6 flex gap-2">
//                       <button
//                         onClick={() => startEdit(selected)}
//                         className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium hover:bg-gray-50"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => remove(selected.id)}
//                         className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   )}
//                 </div>

//                 {/* Form */}
//                 <div className="md:col-span-3">
//                   <div className="grid grid-cols-1 gap-3">
//                     <label className="grid gap-1">
//                       <span className="text-xs font-medium text-gray-500">Name *</span>
//                       <input
//                         value={editing?.id === selected.id ? editing.name : selected.name}
//                         onChange={(e) => editing && onField("name", e.target.value)}
//                         disabled={!editing || editing.id !== selected.id}
//                         className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 disabled:bg-gray-50"
//                       />
//                     </label>

//                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                       <label className="grid gap-1">
//                         <span className="text-xs font-medium text-gray-500">Email</span>
//                         <input
//                           value={editing?.id === selected.id ? editing.email || "" : selected.email || ""}
//                           onChange={(e) => editing && onField("email", e.target.value)}
//                           disabled={!editing || editing.id !== selected.id}
//                           className={`rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 disabled:bg-gray-50 ${
//                             editing && editing.id === selected.id && !validateEmail(editing.email)
//                               ? "border-red-400"
//                               : "border-gray-300"
//                           }`}
//                         />
//                       </label>
//                       <label className="grid gap-1">
//                         <span className="text-xs font-medium text-gray-500">Phone</span>
//                         <input
//                           value={editing?.id === selected.id ? editing.phone || "" : selected.phone || ""}
//                           onChange={(e) => editing && onField("phone", e.target.value)}
//                           disabled={!editing || editing.id !== selected.id}
//                           className={`rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 disabled:bg-gray-50 ${
//                             editing && editing.id === selected.id && !validatePhone(editing.phone)
//                               ? "border-red-400"
//                               : "border-gray-300"
//                           }`}
//                         />
//                       </label>
//                     </div>

//                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                       <label className="grid gap-1">
//                         <span className="text-xs font-medium text-gray-500">Company</span>
//                         <input
//                           value={editing?.id === selected.id ? editing.company || "" : selected.company || ""}
//                           onChange={(e) => editing && onField("company", e.target.value)}
//                           disabled={!editing || editing.id !== selected.id}
//                           className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 disabled:bg-gray-50"
//                         />
//                       </label>
//                       <label className="grid gap-1">
//                         <span className="text-xs font-medium text-gray-500">Title</span>
//                         <input
//                           value={editing?.id === selected.id ? editing.title || "" : selected.title || ""}
//                           onChange={(e) => editing && onField("title", e.target.value)}
//                           disabled={!editing || editing.id !== selected.id}
//                           className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 disabled:bg-gray-50"
//                         />
//                       </label>
//                     </div>

//                     <label className="grid gap-1">
//                       <span className="text-xs font-medium text-gray-500">Notes</span>
//                       <textarea
//                         rows={5}
//                         value={editing?.id === selected.id ? editing.notes || "" : selected.notes || ""}
//                         onChange={(e) => editing && onField("notes", e.target.value)}
//                         disabled={!editing || editing.id !== selected.id}
//                         className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 disabled:bg-gray-50"
//                       />
//                     </label>

//                     {/* Tags input */}
//                     <div className="grid gap-1">
//                       <span className="text-xs font-medium text-gray-500">Tags</span>
//                       <div className="flex flex-wrap items-center gap-2 rounded-lg border border-gray-300 p-2">
//                         {(editing?.id === selected.id ? editing.tags : selected.tags)?.map((t) => (
//                           <Tag key={t} label={t} onRemove={editing ? () => removeTag(t) : undefined} />
//                         ))}
//                         {editing && editing.id === selected.id && (
//                           <input
//                             placeholder="Type a tag and press Enter"
//                             className="min-w-[12ch] flex-1 border-none text-sm outline-none"
//                             onKeyDown={(e) => {
//                               if (e.key === "Enter") {
//                                 e.preventDefault();
//                                 const v = (e.currentTarget.value || "").trim().toLowerCase();
//                                 if (v) addTag(v);
//                                 e.currentTarget.value = "";
//                               }
//                             }}
//                           />
//                         )}
//                       </div>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex items-center justify-end gap-2 pt-2">
//                       {editing && editing.id === selected.id ? (
//                         <>
//                           <button
//                             onClick={() => {
//                               if (adding) {
//                                 // If user cancels a newly created item, remove it
//                                 setContacts((prev) => prev.filter((c) => c.id !== editing.id));
//                                 setAdding(false);
//                               }
//                               cancelEdit();
//                             }}
//                             className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
//                           >
//                             Cancel
//                           </button>
//                           <button
//                             onClick={() => {
//                               save();
//                               setAdding(false);
//                             }}
//                             className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-black/90"
//                           >
//                             Save
//                           </button>
//                         </>
//                       ) : (
//                         <button
//                           onClick={() => startEdit(selected)}
//                           className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-black/90"
//                         >
//                           Edit
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </section>
//       </div>

//       {toast && <Toast message={toast} onClose={() => setToast("")} />}
//     </div>
//   );
// }
