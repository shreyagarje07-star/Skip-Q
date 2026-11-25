import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { canteens as initialCanteens, statusConfig } from '../data/mockData';
import { Canteen, CrowdStatus } from '../types';

export default function CrowdStatusScreen() {
  const [canteens, setCanteens] = useState(initialCanteens);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate random status change for demo
    setTimeout(() => {
      const statuses: CrowdStatus[] = ['empty', 'moderate', 'crowded'];
      const waits = [2, 5, 8, 12, 15, 20];
      setCanteens((prev) =>
        prev.map((c) => ({
          ...c,
          status: statuses[Math.floor(Math.random() * statuses.length)],
          waitTime: waits[Math.floor(Math.random() * waits.length)],
        }))
      );
      setRefreshing(false);
    }, 800);
  };

  const renderCanteen = ({ item }: { item: Canteen }) => {
    const config = statusConfig[item.status];
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.iconCircle}>
            <Ionicons name="restaurant" size={24} color="#16A34A" />
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.canteenName}>{item.name}</Text>
            <Text style={styles.waitText}>
              ~{item.waitTime} min wait
            </Text>
          </View>
          <View style={[styles.badge, { backgroundColor: config.bg }]}>
            <View style={[styles.dot, { backgroundColor: config.color }]} />
            <Text style={[styles.badgeText, { color: config.color }]}>
              {config.label}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>SkipQ</Text>
          <Text style={styles.subtitle}>Live Crowd Status</Text>
        </View>
        <TouchableOpacity onPress={onRefresh} style={styles.refreshBtn}>
          <Ionicons name="refresh" size={22} color="#16A34A" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={canteens}
        keyExtractor={(item) => item.id}
        renderItem={renderCanteen}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#16A34A']}
            tintColor="#16A34A"
          />
        }
      />

      <View style={styles.tip}>
        <Ionicons name="information-circle-outline" size={18} color="#6B7280" />
        <Text style={styles.tipText}>
          Pull to refresh or tap the icon for latest status
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#16A34A',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  refreshBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
  },
  canteenName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  waitText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 6,
  },
  tipText: {
    fontSize: 12,
    color: '#6B7280',
  },
});
