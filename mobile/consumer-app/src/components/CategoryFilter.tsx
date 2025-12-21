import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

const categories = [
  { key: 'all', label: 'All', icon: 'apps' },
  { key: 'electronic', label: 'Electronic', icon: 'audiotrack' },
  { key: 'hip-hop', label: 'Hip Hop', icon: 'music-note' },
  { key: 'rock', label: 'Rock', icon: 'music-video' },
  { key: 'pop', label: 'Pop', icon: 'star' },
  { key: 'jazz', label: 'Jazz', icon: 'piano' },
  { key: 'classical', label: 'Classical', icon: 'library-music' },
  { key: 'comedy', label: 'Comedy', icon: 'emoji-emotions' },
  { key: 'sports', label: 'Sports', icon: 'sports-soccer' },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onSelect }) => {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category.key}
          style={[
            styles.categoryButton,
            selected === category.key && styles.categoryButtonActive
          ]}
          onPress={() => onSelect(category.key)}
        >
          <Icon 
            name={category.icon} 
            size={20} 
            color={selected === category.key ? '#3B82F6' : '#94a3b8'} 
          />
          <Text style={[
            styles.categoryText,
            selected === category.key && styles.categoryTextActive
          ]}>
            {category.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 4,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  categoryButtonActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 14,
    color: '#94a3b8',
    marginLeft: 6,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#3B82F6',
  },
});
