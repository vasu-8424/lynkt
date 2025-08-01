import React,{useState,useEffect} from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  Alert
} from "react-native";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  UserPlus,
  MoreVertical,
  
} from "lucide-react-native";
import { supabase } from "../../lib/Superbase";
// import Share from 'react-native-share';
import { Ionicons } from '@expo/vector-icons';
import ThreeDotsMenu from './ThreeDotsMenu';



interface PostCardProps {
  postId: string;
  userId: string;
  user: {
    name: string;
    role: string;
    avatar: string;
    time: string;
  };
  content: string;
  images: string[];
  stats: {
    likes: number;
    comments: number;
    shares: number;
    saves: number;
  };
  onDelete?: (postId: string) => void;
  onMuteStatusChange?: () => void;
}

const PostCard = ({ postId,userId,user, content, images, stats, onDelete, onMuteStatusChange }: PostCardProps) => {
  const [liked, setLiked] = useState(false);
const [saved, setSaved] = useState(false);
const [likeCount, setLikeCount] = useState(stats.likes);
const [saveCount, setSaveCount] = useState(stats.saves);
const [modalVisible, setModalVisible] = useState(false);
const [currentUserId, setCurrentUserId] = useState<string | null>(null);
const [isMuted, setIsMuted] = useState(false);

const checkLikeStatus = async () => {
  const { data } = await supabase
    .from("post_likes")
    .select("*")
    .eq("post_id", postId)
    .eq("user_id", userId)
    .single();
  if (data) setLiked(true);
};

const checkSaveStatus = async () => {
  const { data } = await supabase
    .from("post_saves")
    .select("*")
    .eq("post_id", postId)
    .eq("user_id", userId)
    .single();
  if (data) setSaved(true);
};

const checkMuteStatus = async () => {
  if (!currentUserId) return;
  const { data } = await supabase
    .from("muted_accounts")
    .select("*")
    .eq("muted_by_user_id", currentUserId)
    .eq("muted_user_id", userId)
    .single();
  setIsMuted(!!data);
};

const handleMuteAccount = async () => {
  if (!currentUserId) return;
  try {
    const { error } = await supabase
      .from("muted_accounts")
      .insert([{ muted_by_user_id: currentUserId, muted_user_id: userId }]);
    if (error) throw error;
    setIsMuted(true);
    if (onMuteStatusChange) onMuteStatusChange();
    Alert.alert("Muted", `You will no longer see posts from ${user.name}.`);
  } catch (error) {
    console.error("Mute error:", error);
    Alert.alert("Error", error?.message || JSON.stringify(error) || "Failed to mute account. Please try again.");
  }
};

const handleUnmuteAccount = async () => {
  if (!currentUserId) return;
  try {
    const { error } = await supabase
      .from("muted_accounts")
      .delete()
      .eq("muted_by_user_id", currentUserId)
      .eq("muted_user_id", userId);
    if (error) throw error;
    setIsMuted(false);
    if (onMuteStatusChange) onMuteStatusChange();
    Alert.alert("Unmuted", `You will now see posts from ${user.name} again.`);
  } catch (error) {
    console.error("Unmute error:", error);
    Alert.alert("Error", error?.message || JSON.stringify(error) || "Failed to unmute account. Please try again.");
  }
};

useEffect(() => {
  supabase.auth.getUser().then(({ data: { user } }) => {
    setCurrentUserId(user?.id || null);
  });
  checkLikeStatus();
  checkSaveStatus();
}, []);

useEffect(() => {
  if (currentUserId) {
    checkMuteStatus();
  }
}, [currentUserId]);

/* useEffect(()=>{
  // Count total likes
const countLikes = async()=>{
    const { count: totalLikes } = await supabase
    .from("post_likes")
    .select("*", { count: "exact", head: true })
    .eq("post_id", postId);

  setLikeCount(totalLikes || 0);
  countLikes();
}
},[liked])

useEffect(()=>{
  // Count total likes
const countSaves = async()=>{
    const { count: totalSaves } = await supabase
    .from("post_saves")
    .select("*", { count: "exact", head: true })
    .eq("post_id", postId);

  setSaveCount(totalSaves || 0);
  countSaves();
}
},[saved]) */

const toggleSave = async () => {
  if (saved) {
    await supabase
      .from("post_saves")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", userId);

    setSaveCount((prev) => prev - 1);

    await supabase
      .from("posts")
      .update({ saves: saveCount - 1 })
      .eq("id", postId);
  } else {
    await supabase
      .from("post_saves")
      .insert([{ post_id: postId, user_id: userId }]);

    setSaveCount((prev) => prev + 1);

    await supabase
      .from("posts")
      .update({ saves: saveCount + 1 })
      .eq("id", postId);
  }

  setSaved(!saved);
};


const toggleLike = async () => {
  if (liked) {
    await supabase
      .from("post_likes")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", userId);

    setLikeCount((prev) => prev - 1);

    await supabase
      .from("posts")
      .update({ likes: likeCount - 1 })
      .eq("id", postId);
  } else {
    await supabase
      .from("post_likes")
      .insert([{ post_id: postId, user_id: userId }]);

    setLikeCount((prev) => prev + 1);

    await supabase
      .from("posts")
      .update({ likes: likeCount + 1 })
      .eq("id", postId);
  }

  setLiked(!liked);
};

/* share */
const postUrl = 'https://example.com/post/preview';

const shareOptions = {
  title: 'Check this out!',
  message: "Here's a post you might like:",
  url: postUrl,
};

/*   const shareToWhatsApp = async () => {
    try {
      await Share.shareSingle({ ...shareOptions, social: Share.Social.WHATSAPP });
      setModalVisible(false);
    } catch (err) {
      console.log(err);
    }
  };

  const shareToFacebook = async () => {
    try {
      await Share.shareSingle({ ...shareOptions, social: Share.Social.FACEBOOK });
      setModalVisible(false);
    } catch (err) {
      console.log(err);
    }
  }; */

 /*  const shareGeneral = async () => {
    try {
      await Share.open(shareOptions);
      setModalVisible(false);
    } catch (err) {
      console.log(err);
    }
  }; */

const handleDeletePost = async () => {
  Alert.alert(
    "Delete Post",
    "Are you sure you want to delete this post?",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const { error } = await supabase.from("posts").delete().eq("id", postId);
          if (!error) {
            Alert.alert("Deleted", "Post deleted successfully");
            if (typeof onDelete === 'function') onDelete(postId);
          } else {
            Alert.alert("Error", error.message);
          }
        },
      },
    ]
  );
};

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={{ marginLeft: 10, flexDirection: 'row', alignItems: 'center' }}>
            <View>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.role}>{user.role}</Text>
              <Text style={styles.role}>{user.time}</Text>
            </View>
            {isMuted && (
              <Ionicons name="volume-mute" size={18} color="#d11a2a" style={{ marginLeft: 8 }} />
            )}
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.followButton}>
            <UserPlus size={16} color="white" />
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>
          <ThreeDotsMenu
            onNotInterested={() => Alert.alert('Not Interested', 'You will see fewer posts like this.')}
            onReport={() => Alert.alert('Report', 'Thank you for your feedback. We will review this post.')}
            onMute={handleMuteAccount}
            onUnmute={handleUnmuteAccount}
            isMuted={isMuted}
          />
          {currentUserId === userId && (
            <TouchableOpacity style={{ paddingLeft: 10 }} onPress={handleDeletePost}>
              <Ionicons name="trash" size={20} color="#d11a2a" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View style={{ height: 1, backgroundColor: '#eee', marginVertical: 8 }} />
      {/* Post Text */}
      <Text style={styles.contentText}>{content}</Text>

      {/* Post Images */}
      <FlatList
        data={images}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.postImage} />
        )}
        contentContainerStyle={{ gap: 12, paddingVertical: 12 }}
        showsHorizontalScrollIndicator={false}
      />

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <TouchableOpacity style={styles.statItem} onPress={toggleLike}>
    <Heart size={18} color={liked ? "red" : "#444"} fill={liked ? "red" : "none"} />
    <Text style={styles.statText}>{likeCount}</Text>
  </TouchableOpacity>
        <View style={styles.statItem}>
          <MessageCircle size={18} color="#444" />
          <Text style={styles.statText}>{stats.comments}</Text>
        </View>
        {/* <View style={styles.statItem}>
          <Share2 size={18} color="#444" />
          <Text style={styles.statText}>{stats.shares} </Text>
        </View> */}
        <View>
      {/* Share Button */}
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.statItem}>
        <Share2 size={18} color="#444" />
        <Text style={styles.statText}>{stats.shares}</Text>
      </TouchableOpacity>

      {/* Modal for Share Options */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Share via</Text>

            <TouchableOpacity onPress={()=>Alert.alert("will be implemented")} style={styles.shareButton}>
              
<Ionicons name="logo-whatsapp" size={24} color="#25D366" />
              <Text style={styles.shareText}>WhatsApp</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>Alert.alert("will be implemented")} style={styles.shareButton}>
         
              
<Ionicons name="logo-facebook" size={24} color="#1877F2" />

              <Text style={styles.shareText}>Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>Alert.alert("will be implemented")} style={styles.shareButton}>
              <Share2 size={20} color="#444" />
              <Text style={styles.shareText}>More...</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
        <TouchableOpacity style={styles.statItem} onPress={toggleSave}>
    <Bookmark size={18} color={saved ? "#2e9df7" : "#444"} fill={saved ? "#2e9df7" : "none"} />
    <Text style={styles.statText}>{saveCount}</Text>
  </TouchableOpacity>
      </View>
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginVertical: 10,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  name: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
  },
  role: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  followButton: {
    backgroundColor: "#2e9df7",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  followText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
    marginLeft: 4,
  },
  contentText: {
    marginTop: 12,
    fontSize: 14,
    color: "#333",
  },
  postImage: {
    width: 160,
    height: 140,
    borderRadius: 8,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  statText: {
    fontSize: 13,
    color: "#444",
  },
 
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  shareText: {
    fontSize: 16,
  },
  cancelButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    color: 'red',
  },
  muteIcon: {
    padding: 6,
  },
});
