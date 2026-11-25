import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import QRCode from 'react-native-qrcode-svg';
import { useCart } from '../context/CartContext';

export default function CheckoutScreen() {
  const navigation = useNavigation();
  const { cart, totalPrice, clearCart } = useCart();
  const [paid, setPaid] = useState(false);

  const orderId = `SKQ${Math.floor(1000 + Math.random() * 9000)}`;
  const counter = Math.floor(1 + Math.random() * 4);
  const readyIn = 8 + Math.floor(Math.random() * 7); // 8-14 min

  const handlePay = () => {
    // Mock Razorpay payment
    Alert.alert(
      'Razorpay',
      `Pay ₹${totalPrice} securely?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay Now',
          onPress: () => {
            setPaid(true);
          },
        },
      ]
    );
  };

  const handleDone = () => {
    clearCart();
    navigation.goBack();
  };

  if (paid) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.paidContent}>
          <View style={styles.successHeader}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={56} color="#16A34A" />
            </View>
            <Text style={styles.successTitle}>Order Confirmed!</Text>
            <Text style={styles.successSub}>Show this QR at the counter</Text>
          </View>

          <View style={styles.qrCard}>
            <QRCode
              value={`SKIPQ|${orderId}|COUNTER-${counter}|TOTAL-${totalPrice}`}
              size={180}
              color="#111827"
              backgroundColor="#FFFFFF"
            />
            <Text style={styles.orderId}>#{orderId}</Text>
          </View>

          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Ionicons name="storefront-outline" size={20} color="#6B7280" />
              <Text style={styles.detailLabel}>Pickup Counter</Text>
              <Text style={styles.detailValue}>Counter {counter}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Ionicons name="time-outline" size={20} color="#6B7280" />
              <Text style={styles.detailLabel}>Ready in</Text>
              <Text style={styles.detailValue}>~{readyIn} min</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Ionicons name="cash-outline" size={20} color="#6B7280" />
              <Text style={styles.detailLabel}>Paid</Text>
              <Text style={[styles.detailValue, { color: '#16A34A' }]}>
                ₹{totalPrice}
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.scanBtn} activeOpacity={0.85}>
            <Ionicons name="qr-code-outline" size={22} color="#FFF" />
            <Text style={styles.scanText}>Scan to Collect</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.doneBtn} onPress={handleDone}>
            <Text style={styles.doneText}>Back to Menu</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Order Summary</Text>

        {cart.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <Text style={styles.itemEmoji}>{item.emoji}</Text>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQty}>x{item.quantity}</Text>
            </View>
            <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
          </View>
        ))}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{totalPrice}</Text>
        </View>

        <View style={styles.payNote}>
          <Ionicons name="shield-checkmark" size={18} color="#16A34A" />
          <Text style={styles.payNoteText}>
            Secure payment powered by Razorpay
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.payBtn}
          onPress={handlePay}
          activeOpacity={0.85}
        >
          <Ionicons name="card-outline" size={22} color="#FFF" />
          <Text style={styles.payText}>Pay with Razorpay · ₹{totalPrice}</Text>
        </TouchableOpacity>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  itemEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  itemQty: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#EA580C',
  },
  payNote: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 8,
  },
  payNoteText: {
    fontSize: 13,
    color: '#6B7280',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  payBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#16A34A',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 10,
  },
  payText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // Paid state
  paidContent: {
    padding: 24,
    alignItems: 'center',
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  successIcon: {
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  successSub: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  qrCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 20,
  },
  orderId: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: 1,
  },
  detailsCard: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailLabel: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  scanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EA580C',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    marginBottom: 12,
  },
  scanText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  doneBtn: {
    paddingVertical: 12,
  },
  doneText: {
    color: '#6B7280',
    fontSize: 15,
    fontWeight: '600',
  },
});
