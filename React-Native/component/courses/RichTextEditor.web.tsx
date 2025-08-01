import React, { useCallback, useState } from 'react';
import { StyleSheet, View, TextInput } from 'react-native';

interface RichTextEditorProps {
  initialContent: string;
  onContentChange: (content: string) => void;
}

const RichTextEditorComponent: React.FC<RichTextEditorProps> = ({ 
  initialContent, 
  onContentChange 
}) => {
  const [text, setText] = useState(initialContent || '');
  
  // Handle content change
  const handleChange = useCallback((newText: string) => {
    setText(newText);
    onContentChange(newText);
  }, [onContentChange]);

  // Web version uses a simple text input
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.webInput}
        multiline
        value={text}
        onChangeText={handleChange}
        placeholder="Enter course description"
        textAlignVertical="top"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 4,
  },
  webInput: {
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
