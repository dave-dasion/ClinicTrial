import { NavStatelessComponent } from 'interfaces';
import React from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from 'style';
import navigationOptions from './Billing.navigationOptions';
import { useNavigation } from '@react-navigation/native';

const billingData = [
  {
    id: '1',
    patientName: 'Jackie Pat',
    doctorName: 'Dr. Demen Lee',
    date: '2025-04-01',
    details: [
      {
        cpt4: "99212",
        copay: "25.00",
        amount: "580.00",
        name: "Jackie Pat",
        units: "1",
        date: "2025-04-01",
      },
      {
        cpt4: "99213",
        amount: "340.00",
        name: "Jackie Pat",
        units: "1",
        date: "2025-04-01",
      },
      {
        icd10: "G23.1",
        name: "Jackie Pat",
        amount: "440.00",
        units: "1",
        date: "2025-04-01",
      },
    ]
  },
  {
    id: '2',
    patientName: 'Jane Smith',
    doctorName: 'Dr. Emily Johnson',
    date: '2025-04-02',
    details: [
      {
        cpt4: "99214",
        copay: "30.00",
        amount: "750.00",
        name: "Jane Smith",
        units: "1",
        date: "2025-04-02",
      },
      {
        cpt4: "99212",
        amount: "280.00",
        name: "Jane Smith",
        units: "1",
        date: "2025-04-02",
      },
      {
        icd10: "M79.3",
        name: "Jane Smith",
        amount: "180.00",
        units: "1",
        date: "2025-04-02",
      },
    ]
  },
  {
    id: '3',
    patientName: 'Robert Brown',
    doctorName: 'Dr. Michael Wilson',
    date: '2025-04-03',
    details: [
      {
        cpt4: "99215",
        copay: "40.00",
        amount: "950.00",
        name: "Robert Brown",
        units: "1",
        date: "2025-04-03",
      },
      {
        cpt4: "99213",
        amount: "420.00",
        name: "Robert Brown",
        units: "1",
        date: "2025-04-03",
      },
      {
        icd10: "I25.9",
        name: "Robert Brown",
        amount: "380.00",
        units: "1",
        date: "2025-04-03",
      },
    ]
  },
];

interface BillingItem {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  details: Array<{
    cpt4?: string;
    icd10?: string;
    copay?: string;
    amount: string;
    name: string;
    units: string;
    date: string;
  }>;
}

const Billing: NavStatelessComponent = () => {
  const navigation = useNavigation();

  const renderBillingItem = ({ item }: { item: BillingItem }) => {
    const totalAmount = item.details.reduce((sum, detail) => {
      return sum + (parseFloat(detail.amount) || 0);
    }, 0);

    const totalCopay = item.details.reduce((sum, detail) => {
      return sum + (parseFloat(detail.copay) || 0);
    }, 0);

    return (
      <TouchableOpacity 
        style={styles.itemMainContainer} 
        activeOpacity={0.7} 
        onPress={() => navigation.navigate('BillingDetails', { billingItem: item })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.patientName}>{item.patientName}</Text>
          <Text style={styles.totalAmount}>${totalAmount.toFixed(2)}</Text>
        </View>
        
        <View style={styles.cardBody}>
          <Text style={styles.doctorName}>{item.doctorName}</Text>
          <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
        </View>

        {totalCopay > 0 && (
          <View style={styles.copayContainer}>
            <Text style={styles.copayLabel}>Copay: </Text>
            <Text style={styles.copayAmount}>${totalCopay.toFixed(2)}</Text>
          </View>
        )}

        <View style={styles.detailsContainer}>
          <Text style={styles.detailsCount}>
            {item.details.length} item{item.details.length !== 1 ? 's' : ''}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={billingData}
        renderItem={renderBillingItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  listContent: {
    padding: 16,
  },
  itemMainContainer: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    flex: 1,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  doctorName: {
    fontSize: 14,
    color: '#7f8c8d',
    flex: 1,
  },
  date: {
    fontSize: 14,
    color: '#95a5a6',
  },
  copayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  copayLabel: {
    fontSize: 14,
    color: '#34495e',
  },
  copayAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#e74c3c',
  },
  detailsContainer: {
    alignItems: 'flex-end',
  },
  detailsCount: {
    fontSize: 12,
    color: '#95a5a6',
    fontStyle: 'italic',
  },
});

Billing.navigationOptions = navigationOptions;

export default Billing;