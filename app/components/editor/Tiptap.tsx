'use client';
import { useEffect } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Toolbar from './Toolbar';

interface TiptapProps {
  onChange: React.Dispatch<string>;
  content: string;
}

const Tiptap: React.FC<TiptapProps> = ({ onChange, content }) => {
  const handleChange = (newContent: string) => {
    onChange(newContent);
  };
  const editor = useEditor({
    extensions: [StarterKit, Underline],
    editorProps: {
      attributes: {
        class:
          'flex flex-col border border-gray-700 focus-visible:outline-none p-2.5 lg:p-5 min-h-[20rem]',
      },
    },
    onUpdate: ({ editor }) => {
      handleChange(editor.getHTML());
    },
  });
  useEffect(() => {
    if (!editor) return;

    const editorContent = editor.getHTML();

    // Keep the editor in sync with externally loaded content (for example when
    // opening an existing post), but do not reset Tiptap on every keystroke.
    // Resetting content after each `onUpdate` moves the selection/cursor to the
    // end of the document while editing.
    if (content !== editorContent) {
      editor.commands.setContent(content, false);
    }
  }, [editor, content]);

  return (
    <div className="editor ">
      <Toolbar editor={editor} />
      <EditorContent style={{ whiteSpace: 'pre-line' }} editor={editor} />
    </div>
  );
};

export default Tiptap;
