import React, { useRef, useCallback, useState, useEffect } from 'react';
import { StyleSheet, View, Platform, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { Bold, Italic, List, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react-native';

interface RichTextEditorProps {
  initialContent: string;
  onContentChange: (content: string) => void;
}

const RichTextEditorComponent: React.FC<RichTextEditorProps> = ({ 
  initialContent, 
  onContentChange 
}) => {
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isBulletList, setIsBulletList] = useState(false);
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');
  const [text, setText] = useState(initialContent || '');
  
  // Handle content change
  const handleChange = useCallback((newText: string) => {
    setText(newText);
    onContentChange(newText);
  }, [onContentChange]);

  // For web and other platforms, just use a simple text input
  if (Platform.OS === 'web' || Platform.OS === 'android') {
    return (
      <View style={styles.container}>
        <TextInput
          style={styles.androidInput}
          multiline
          value={text}
          onChangeText={handleChange}
          placeholder="Enter course description"
          textAlignVertical="top"
        />
      </View>
    );
  }

  // For iOS, use dynamic import to avoid loading issues
  return (
    <IOSRichTextEditor 
      text={text}
      onTextChange={handleChange}
    />
  );
};

// Separate component for iOS rich text editor with dynamic imports
const IOSRichTextEditor: React.FC<{
  text: string;
  onTextChange: (text: string) => void;
}> = ({ text, onTextChange }) => {
  const editorRef = useRef<any>(null);
  const [richEditorComponents, setRichEditorComponents] = useState<{
    RichEditor: any;
    RichToolbar: any;
    actions: any;
  } | null>(null);

  useEffect(() => {
    // Only load the rich editor on iOS
    if (Platform.OS === 'ios') {
      const loadRichEditor = async () => {
        try {
          const module = await import('react-native-pell-rich-editor');
          setRichEditorComponents({
            RichEditor: module.RichEditor,
            RichToolbar: module.RichToolbar,
            actions: module.actions,
          });
        } catch (error) {
          console.warn('Failed to load rich editor:', error);
        }
      };
      loadRichEditor();
    }
  }, []);

  // Fallback to simple text input if rich editor is not available
  if (!richEditorComponents) {
    return (
      <View style={styles.container}>
        <TextInput
          style={styles.androidInput}
          multiline
          value={text}
          onChangeText={onTextChange}
          placeholder="Enter course description"
          textAlignVertical="top"
        />
      </View>
    );
  }

  const { RichEditor, RichToolbar, actions } = richEditorComponents;

  return (
    <View style={styles.container}>
      <RichToolbar
        style={styles.richToolbar}
        editor={editorRef}
        selectedIconTint="#2563eb"
        iconTint="#4b5563"
        iconSize={14}
        actions={[
          actions.setBold,
          actions.setItalic,
          actions.setUnderline,
          actions.insertBulletsList,
          actions.alignLeft,
          actions.alignCenter,
          actions.alignRight,
        ]}
      />
      <ScrollView>
        <RichEditor
          ref={editorRef}
          style={styles.richEditor}
          onChange={onTextChange}
          initialContentHTML={text}
          placeholder="Enter course description"
          initialHeight={100}
          useContainer={true}
          allowFileAccess={true}
          allowUniversalAccessFromFileURLs={true}
          mixedContentMode="always"
          scrollEnabled={true}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 4,
  },
  richToolbar: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    height: 28,
  },
  richEditor: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: '#e5e7eb',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    minHeight: 100,
    paddingHorizontal: 8,
  },
  androidInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    maxHeight: 200,
    fontSize: 14,
    textAlignVertical: 'top',
  }
});

export default React.memo(RichTextEditorComponent);