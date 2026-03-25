import { useRoute } from "@react-navigation/native";
import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Colors } from "style";
import navigationOptions from "./BillingDetails.navigationOptions";
import { NavStatelessComponent } from "interfaces";

interface BillingDetail {
  cpt4?: string;
  icd10?: string;
  copay?: string;
  amount: string;
  name: string;
  units: string;
  date: string;
}

interface BillingItem {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  details: BillingDetail[];
}

const BillingDetails: NavStatelessComponent = () => {
  const route = useRoute<any>();
  
  const { billingItem }: { billingItem: BillingItem } = route.params || {};
  
  if (!billingItem) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No billing information found</Text>
      </View>
    );
  }

  const totalAmount = billingItem.details.reduce((sum, detail) => {
    return sum + (parseFloat(detail.amount) || 0);
  }, 0);

  const totalCopay = billingItem.details.reduce((sum, detail) => {
    return sum + (parseFloat(detail.copay) || 0);
  }, 0);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderDetailItem = (detail: BillingDetail, index: number) => {
    return (
      <View key={index} style={styles.detailCard}>
        <View style={styles.detailHeader}>
          {detail.cpt4 && (
            <View style={styles.codeContainer}>
              <Text style={styles.codeLabel}>CPT4</Text>
              <Text style={styles.codeValue}>{detail.cpt4}</Text>
            </View>
          )}
          {detail.icd10 && (
            <View style={styles.codeContainer}>
              <Text style={styles.codeLabel}>ICD10</Text>
              <Text style={styles.codeValue}>{detail.icd10}</Text>
            </View>
          )}
          <View style={styles.amountContainer}>
            <Text style={styles.amountValue}>${parseFloat(detail.amount).toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.detailBody}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Provider:</Text>
            <Text style={styles.detailValue}>{billingItem.doctorName}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Service Date:</Text>
            <Text style={styles.detailValue}>{formatDate(detail.date)}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Units:</Text>
            <Text style={styles.detailValue}>{detail.units}</Text>
          </View>

          {detail.copay && parseFloat(detail.copay) > 0 && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Copay:</Text>
              <Text style={styles.copayValue}>${parseFloat(detail.copay).toFixed(2)}</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Patient Header */}
      <View style={styles.headerCard}>
        <Text style={styles.patientName}>{billingItem.patientName}</Text>
        <Text style={styles.visitDate}>Visit Date: {formatDate(billingItem.date)}</Text>
        <Text style={styles.primaryDoctor}>Primary Provider: {billingItem.doctorName}</Text>
      </View>

      {/* Service Details */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Service Details</Text>
        <Text style={styles.itemCount}>{billingItem.details.length} items</Text>
      </View>

      {billingItem.details.map(renderDetailItem)}

      {/* Summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Billing Summary</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal:</Text>
          <Text style={styles.summaryValue}>${totalAmount.toFixed(2)}</Text>
        </View>

        {totalCopay > 0 && (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Copay:</Text>
            <Text style={styles.copaySummaryValue}>${totalCopay.toFixed(2)}</Text>
          </View>
        )}

        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total Amount:</Text>
          <Text style={styles.totalValue}>${totalAmount.toFixed(2)}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerCard: {
    backgroundColor: Colors.white,
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  patientName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
  },
  visitDate: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  primaryDoctor: {
    fontSize: 16,
    color: '#34495e',
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
  },
  itemCount: {
    fontSize: 14,
    color: '#95a5a6',
    fontStyle: 'italic',
  },
  detailCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 10,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  codeContainer: {
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 8,
  },
  codeLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7f8c8d',
    textTransform: 'uppercase',
  },
  codeValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2c3e50',
  },
  amountContainer: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#27ae60',
  },
  detailBody: {
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
  },
  copayValue: {
    fontSize: 14,
    color: '#e74c3c',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: Colors.white,
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#34495e',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  copaySummaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e74c3c',
  },
  totalRow: {
    borderTopWidth: 2,
    borderTopColor: '#3498db',
    paddingTop: 12,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#27ae60',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginTop: 50,
  },
});

BillingDetails.navigationOptions = navigationOptions;

export default BillingDetails;