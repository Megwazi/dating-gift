// import { useEditor, EditorContent } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import Underline from "@tiptap/extension-underline";
// import { TextAlign } from "@tiptap/extension-text-align";
// import { TextStyle } from "@tiptap/extension-text-style";
// import { useEffect } from "react";

// function ModTexto({ id, onChange }) {
//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       Underline,
//       TextStyle,
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//     ],
//     content: "<p>Digite seu texto...</p>",
//   });

//   useEffect(() => {
//     if (!editor) return;

//     editor.on("update", () => {
//       if (onChange) {
//         const html = editor.getHTML();
//         onChange(id, html);
//       }
//     });
//   }, [editor, id, onChange]);

//   return (
//     <div className="p-3 rounded-lg text-black flex flex-col gap-2">
//       {/* Toolbar simples */}
//       <EditorContent
//         editor={editor}
//         className="w-full SFReg text-center rounded-md outline-none p-2"
//       />
//       <div className="flex gap-2 mb-2 border p-2 rounded-2xl border-dotted border-pink-500">
//         <button
//           onClick={() => editor.chain().focus().toggleBold().run()}
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-type-bold"></i>
//         </button>
//         <button
//           onClick={() => editor.chain().focus().toggleItalic().run()}
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-type-italic"></i>
//         </button>
//         <button
//           onClick={() => editor.chain().focus().toggleUnderline().run()}
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-type-underline"></i>
//         </button>
//         <button
//           onClick={() => editor.chain().focus().setTextAlign("left").run()}
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-justify-left"></i>
//         </button>
//         <button
//           onClick={() => editor.chain().focus().setTextAlign("center").run()}
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-text-center"></i>
//         </button>
//         <button
//           onClick={() => editor.chain().focus().setTextAlign("right").run()}
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-justify-right"></i>
//         </button>
//         <button
//           onClick={() =>
//             editor.chain().focus().clearNodes().unsetAllMarks().run()
//           }
//           className="px-2 border border-pink-500 rounded"
//         >
//           <i class="bi bi-eraser"></i>
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ModTexto;
