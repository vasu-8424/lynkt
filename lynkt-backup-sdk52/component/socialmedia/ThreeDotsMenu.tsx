import React, { useState } from 'react';
import { View, Modal, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MoreVertical } from 'lucide-react-native';

interface ThreeDotsMenuProps {
  onNotInterested: () => void;
  onReport: () => void;
  onMute: () => void;
  onUnmute: () => void;
  isMuted: boolean;
}

const ThreeDotsMenu: React.FC<ThreeDotsMenuProps> = ({ 
  onNotInterested, 
  onReport, 
  onMute, 
  onUnmute, 
  isMuted 
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <TouchableOpacity onPress={() => setVisible(true)}>
        <MoreVertical size={20} color="#444" />
      </TouchableOpacity>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity style={styles.overlay} onPress={() => setVisible(false)}>
          <View style={styles.menuBox}>
            <TouchableOpacity style={styles.menuItem} onPress={() => { setVisible(false); onNotInterested(); }}>
              <Text style={styles.menuText}>Not Interested</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { setVisible(false); onReport(); }}>
              <Text style={styles.menuText}>Report</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => { 
                setVisible(false); 
                if (isMuted) {
                  onUnmute();
                } else {
                  onMute();
                }
              }}
            >
              <Text style={styles.menuText}>
                {isMuted ? 'Unmute Account' : 'Mute Account'}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    minWidth: 180,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuText: {
    fontSize: 16,
    color: '#222',
    marginLeft: 8,
  },
});

export default ThreeDotsMenu; 