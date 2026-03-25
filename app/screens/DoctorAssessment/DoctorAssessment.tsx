import React, { useEffect, useState, useRef } from "react";
import { 
  Text, 
  TouchableOpacity, 
  View, 
  FlatList, 
  TextInput, 
  Alert, 
  Platform,
  ScrollView,
  StatusBar
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NavStatelessComponent } from "interfaces";
import styles from "./DoctorAssessment.styles";
import { Colors } from "style";
import navigationOptions from './DoctorAssessment.navigationOptions';
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RBSheet from "react-native-raw-bottom-sheet";

const TASKS_KEY = 'TRIAL_TASKS';

const DoctorAssessment: NavStatelessComponent = () => {
  const navigation = useNavigation();
  const bottomSheetRef = useRef<any>(null);
  const detailsSheetRef = useRef<any>(null);

  const [tasks, setTasks] = useState<Array<any>>([]);
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Completed'>('All');
  const [editingTask, setEditingTask] = useState<any | null>(null);
  const [selectedTask, setSelectedTask] = useState<any | null>(null);
  const [titleInput, setTitleInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const seedTasks = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    return [
      {
        id: 't1',
        title: 'Take daily cognition test',
        description: 'Complete the 10-minute cognitive test in the app to track your mental performance',
        dueDate: new Date().toISOString(),
        completed: false,
        createdAt: new Date().toISOString(),
        priority: 'high',
      },
      {
        id: 't2',
        title: 'Report side effects',
        description: 'Log any side effects or symptoms you experienced today. Include severity and duration.',
        dueDate: tomorrow.toISOString(),
        completed: false,
        createdAt: new Date().toISOString(),
        priority: 'medium',
      },
      {
        id: 't3',
        title: 'Attend study visit',
        description: 'Visit clinic for scheduled assessment. Bring your medication diary and any questions.',
        dueDate: nextWeek.toISOString(),
        completed: false,
        createdAt: new Date().toISOString(),
        priority: 'high',
      },
    ];
  };

  const loadTasks = async () => {
    try {
      const raw = await AsyncStorage.getItem(TASKS_KEY);
      if (raw) {
        setTasks(JSON.parse(raw));
      } else {
        const sample = seedTasks();
        setTasks(sample);
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(sample));
      }
    } catch (err) {
      console.error('Failed to load tasks', err);
    }
  };

  const saveTasks = async (nextTasks: any[]) => {
    try {
      setTasks(nextTasks);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(nextTasks));
    } catch (err) {
      console.error('Failed to save tasks', err);
    }
  };

  const openAddModal = () => {
    setEditingTask(null);
    setTitleInput('');
    setDescInput('');
    setDueDate(null);
    bottomSheetRef.current?.open();
  };

  const openEditModal = (task: any) => {
    setEditingTask(task);
    setTitleInput(task.title);
    setDescInput(task.description || '');
    setDueDate(task.dueDate ? new Date(task.dueDate) : null);
    bottomSheetRef.current?.open();
  };

  const showTaskDetails = (task: any) => {
    setSelectedTask(task);
    detailsSheetRef.current?.open();
  };

  const onSave = async () => {
    if (!titleInput.trim()) {
      Alert.alert('Required', 'Please enter a title for the task');
      return;
    }

    if (editingTask) {
      const next = tasks.map((t) => 
        t.id === editingTask.id 
          ? { 
              ...t, 
              title: titleInput.trim(), 
              description: descInput.trim(), 
              dueDate: dueDate ? dueDate.toISOString() : null 
            } 
          : t
      );
      await saveTasks(next);
    } else {
      const newTask = {
        id: String(Date.now()),
        title: titleInput.trim(),
        description: descInput.trim(),
        dueDate: dueDate ? dueDate.toISOString() : null,
        completed: false,
        createdAt: new Date().toISOString(),
        priority: 'medium',
      };
      await saveTasks([newTask, ...tasks]);
    }

    bottomSheetRef.current?.close();
  };

  const toggleComplete = async (taskId: string) => {
    const next = tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t));
    await saveTasks(next);
  };

  const onDelete = (taskId: string) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const next = tasks.filter((t) => t.id !== taskId);
          await saveTasks(next);
          detailsSheetRef.current?.close();
        },
      },
    ]);
  };

  const formatDate = (iso?: string | null) => {
    if (!iso) return 'No due date';
    try {
      const date = new Date(iso);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const taskDate = new Date(date);
      taskDate.setHours(0, 0, 0, 0);
      
      const diffTime = taskDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Tomorrow';
      if (diffDays === -1) return 'Yesterday';
      if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
      if (diffDays < 7) return `In ${diffDays} days`;
      
      return date.toLocaleDateString();
    } catch (e) {
      return 'No due date';
    }
  };

  const isOverdue = (iso?: string | null) => {
    if (!iso) return false;
    try {
      const date = new Date(iso);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const taskDate = new Date(date);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate < today;
    } catch {
      return false;
    }
  };

  const filteredTasks = tasks
    .filter((t) => (filter === 'All' ? true : filter === 'Pending' ? !t.completed : t.completed))
    .sort((a, b) => {
      // Completed tasks go to bottom
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      // Sort by due date
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });

  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      {/* Header */}
      <View style={headerStyles.container}>
        <View style={headerStyles.titleContainer}>
          <Text style={headerStyles.title}>Trial Tasks</Text>
          <Text style={headerStyles.subtitle}>Clinical Trial Management</Text>
        </View>
        <TouchableOpacity onPress={openAddModal} style={headerStyles.addButton}>
          <Ionicons name="add-circle" size={40} color={Colors.AppColor} />
        </TouchableOpacity>
      </View>

      {/* Stats Card */}
      <View style={statsStyles.container}>
        <View style={statsStyles.statItem}>
          <Text style={statsStyles.statNumber}>{pendingCount}</Text>
          <Text style={statsStyles.statLabel}>Pending</Text>
        </View>
        <View style={statsStyles.divider} />
        <View style={statsStyles.statItem}>
          <Text style={statsStyles.statNumber}>{completedCount}</Text>
          <Text style={statsStyles.statLabel}>Completed</Text>
        </View>
        <View style={statsStyles.divider} />
        <View style={statsStyles.statItem}>
          <Text style={statsStyles.statNumber}>{tasks.length}</Text>
          <Text style={statsStyles.statLabel}>Total</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={filterStyles.container}>
        {(['All', 'Pending', 'Completed'] as const).map((f) => (
          <TouchableOpacity 
            key={f} 
            onPress={() => setFilter(f)} 
            style={[
              filterStyles.tab,
              filter === f && filterStyles.activeTab
            ]}
          >
            <Text style={[
              filterStyles.tabText,
              filter === f && filterStyles.activeTabText
            ]}>
              {f}
            </Text>
            {f !== 'All' && (
              <View style={[
                filterStyles.badge,
                filter === f && filterStyles.activeBadge
              ]}>
                <Text style={[
                  filterStyles.badgeText,
                  filter === f && filterStyles.activeBadgeText
                ]}>
                  {f === 'Pending' ? pendingCount : completedCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <View style={emptyStyles.container}>
          <Ionicons name="clipboard-outline" size={64} color={Colors.black50} />
          <Text style={emptyStyles.text}>No {filter.toLowerCase()} tasks</Text>
          <Text style={emptyStyles.subtext}>Tap the + button to add a new task</Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => showTaskDetails(item)}
              style={[
                taskStyles.container,
                item.completed && taskStyles.completedContainer
              ]}
              activeOpacity={0.7}
            >
              <TouchableOpacity 
                onPress={() => toggleComplete(item.id)} 
                style={taskStyles.checkbox}
              >
                <Ionicons 
                  name={item.completed ? 'checkmark-circle' : 'ellipse-outline'} 
                  size={28} 
                  color={item.completed ? Colors.AppColorSecondory : Colors.AppColor} 
                />
              </TouchableOpacity>
              
              <View style={taskStyles.content}>
                <Text style={[
                  taskStyles.title,
                  item.completed && taskStyles.completedTitle
                ]}>
                  {item.title}
                </Text>
                
                {item.description && (
                  <Text 
                    style={taskStyles.description} 
                    numberOfLines={2}
                  >
                    {item.description}
                  </Text>
                )}
                
                <View style={taskStyles.footer}>
                  <View style={taskStyles.dateContainer}>
                    <Ionicons 
                      name="calendar-outline" 
                      size={14} 
                      color={isOverdue(item.dueDate) && !item.completed ? '#d11a2a' : Colors.black50} 
                    />
                    <Text style={[
                      taskStyles.dateText,
                      isOverdue(item.dueDate) && !item.completed && taskStyles.overdueText
                    ]}>
                      {formatDate(item.dueDate)}
                    </Text>
                  </View>
                  
                  {isOverdue(item.dueDate) && !item.completed && (
                    <View style={taskStyles.overdueBadge}>
                      <Text style={taskStyles.overdueBadgeText}>Overdue</Text>
                    </View>
                  )}
                </View>
              </View>

              <TouchableOpacity 
                onPress={() => openEditModal(item)} 
                style={taskStyles.editButton}
              >
                <Ionicons name="create-outline" size={20} color={Colors.black50} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Add/Edit Bottom Sheet */}
      <RBSheet
        ref={bottomSheetRef}
        height={550}
        openDuration={250}
        closeDuration={200}
        customStyles={{
          container: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingHorizontal: 20,
            paddingTop: 10,
          },
        }}
      >
        <View style={sheetStyles.handle} />
        
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={sheetStyles.title}>
            {editingTask ? 'Edit Task' : 'New Task'}
          </Text>

          <View style={sheetStyles.section}>
            <Text style={sheetStyles.label}>Title *</Text>
            <TextInput
              placeholder="Enter task title"
              value={titleInput}
              onChangeText={setTitleInput}
              style={sheetStyles.input}
              placeholderTextColor={Colors.black50}
            />
          </View>

          <View style={sheetStyles.section}>
            <Text style={sheetStyles.label}>Description</Text>
            <TextInput
              placeholder="Add details about this task"
              value={descInput}
              onChangeText={setDescInput}
              style={[sheetStyles.input, sheetStyles.textArea]}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              placeholderTextColor={Colors.black50}
            />
          </View>

          <View style={sheetStyles.section}>
            <Text style={sheetStyles.label}>Due Date</Text>
            <TouchableOpacity
              onPress={() => setDatePickerVisible(true)}
              style={sheetStyles.dateButton}
            >
              <Ionicons name="calendar-outline" size={20} color={Colors.AppColor} />
              <Text style={sheetStyles.dateButtonText}>
                {dueDate ? dueDate.toLocaleDateString('en-US', { 
                  weekday: 'short',
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                }) : 'Set due date (optional)'}
              </Text>
            </TouchableOpacity>
            {dueDate && (
              <TouchableOpacity
                onPress={() => setDueDate(null)}
                style={sheetStyles.clearButton}
              >
                <Text style={sheetStyles.clearButtonText}>Clear date</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={sheetStyles.buttonContainer}>
            <TouchableOpacity
              onPress={() => bottomSheetRef.current?.close()}
              style={[sheetStyles.button, sheetStyles.cancelButton]}
            >
              <Text style={sheetStyles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={onSave}
              style={[sheetStyles.button, sheetStyles.saveButton]}
            >
              <Text style={sheetStyles.saveButtonText}>
                {editingTask ? 'Save Changes' : 'Add Task'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </RBSheet>

      {/* Task Details Bottom Sheet */}
      <RBSheet
        ref={detailsSheetRef}
        height={500}
        openDuration={250}
        closeDuration={200}
        customStyles={{
          container: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingHorizontal: 20,
            paddingTop: 10,
          },
        }}
      >
        {selectedTask && (
          <>
            <View style={sheetStyles.handle} />
            
            <View style={detailsStyles.header}>
              <View style={{ flex: 1 }}>
                <Text style={detailsStyles.title}>{selectedTask.title}</Text>
                {selectedTask.completed && (
                  <View style={detailsStyles.completedBadge}>
                    <Ionicons name="checkmark-circle" size={16} color={Colors.AppColorSecondory} />
                    <Text style={detailsStyles.completedText}>Completed</Text>
                  </View>
                )}
              </View>
              <TouchableOpacity
                onPress={() => detailsSheetRef.current?.close()}
                style={detailsStyles.closeButton}
              >
                <Ionicons name="close" size={24} color={Colors.black50} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {selectedTask.description && (
                <View style={detailsStyles.section}>
                  <Text style={detailsStyles.sectionLabel}>Description</Text>
                  <Text style={detailsStyles.sectionText}>{selectedTask.description}</Text>
                </View>
              )}

              <View style={detailsStyles.section}>
                <Text style={detailsStyles.sectionLabel}>Due Date</Text>
                <View style={detailsStyles.dateRow}>
                  <Ionicons 
                    name="calendar-outline" 
                    size={18} 
                    color={isOverdue(selectedTask.dueDate) && !selectedTask.completed ? '#d11a2a' : Colors.AppColor} 
                  />
                  <Text style={[
                    detailsStyles.dateText,
                    isOverdue(selectedTask.dueDate) && !selectedTask.completed && detailsStyles.overdueText
                  ]}>
                    {formatDate(selectedTask.dueDate)}
                  </Text>
                </View>
              </View>

              <View style={detailsStyles.section}>
                <Text style={detailsStyles.sectionLabel}>Created</Text>
                <Text style={detailsStyles.sectionText}>
                  {new Date(selectedTask.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Text>
              </View>

              <View style={detailsStyles.actions}>
                <TouchableOpacity
                  onPress={() => {
                    detailsSheetRef.current?.close();
                    setTimeout(() => {
                      toggleComplete(selectedTask.id);
                    }, 300);
                  }}
                  style={[detailsStyles.actionButton, detailsStyles.completeButton]}
                >
                  <Ionicons 
                    name={selectedTask.completed ? "close-circle-outline" : "checkmark-circle-outline"} 
                    size={20} 
                    color={Colors.AppColorSecondory} 
                  />
                  <Text style={detailsStyles.completeButtonText}>
                    {selectedTask.completed ? 'Mark Incomplete' : 'Mark Complete'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    detailsSheetRef.current?.close();
                    setTimeout(() => {
                      openEditModal(selectedTask);
                    }, 300);
                  }}
                  style={[detailsStyles.actionButton, detailsStyles.editButtonAction]}
                >
                  <Ionicons name="create-outline" size={20} color={Colors.AppColor} />
                  <Text style={detailsStyles.editButtonText}>Edit Task</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => onDelete(selectedTask.id)}
                  style={[detailsStyles.actionButton, detailsStyles.deleteButton]}
                >
                  <Ionicons name="trash-outline" size={20} color="#d11a2a" />
                  <Text style={detailsStyles.deleteButtonText}>Delete Task</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </>
        )}
      </RBSheet>

      {/* Date Picker */}
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        display={Platform.OS === 'ios' ? 'inline' : 'default'}
        onConfirm={(date: Date) => {
          setDatePickerVisible(false);
          setDueDate(date);
        }}
        onCancel={() => setDatePickerVisible(false)}
      />
    </View>
  );
};

// Styles
const headerStyles = {
  container: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingVertical: 16,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: Colors.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.black50,
  },
  addButton: {
    padding: 4,
  },
};

const statsStyles = {
  container: {
    flexDirection: 'row' as const,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center' as const,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: Colors.AppColor,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.black50,
  },
  divider: {
    width: 1,
    backgroundColor: Colors.grey,
    marginHorizontal: 8,
  },
};

const filterStyles = {
  container: {
    flexDirection: 'row' as const,
    marginBottom: 16,
  },
  tab: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.grey,
    marginRight: 8,
  },
  activeTab: {
    backgroundColor: Colors.AppColor,
    borderColor: Colors.AppColor,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.black,
  },
  activeTabText: {
    color: Colors.white,
  },
  badge: {
    backgroundColor: Colors.grey,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
    minWidth: 20,
    alignItems: 'center' as const,
  },
  activeBadge: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold' as const,
    color: Colors.black50,
  },
  activeBadgeText: {
    color: Colors.white,
  },
};

const emptyStyles = {
  container: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingTop: 60,
  },
  text: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.black50,
    marginTop: 16,
  },
  subtext: {
    fontSize: 14,
    color: Colors.black50,
    marginTop: 8,
  },
};

const taskStyles = {
  container: {
    flexDirection: 'row' as const,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  completedContainer: {
    opacity: 0.6,
  },
  checkbox: {
    marginRight: 12,
    paddingTop: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.black,
    marginBottom: 6,
  },
  completedTitle: {
    textDecorationLine: 'line-through' as const,
    color: Colors.black50,
  },
  description: {
    fontSize: 14,
    color: Colors.black50,
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
  },
  dateContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  dateText: {
    fontSize: 12,
    color: Colors.black50,
    marginLeft: 6,
  },
  overdueText: {
    color: '#d11a2a',
    fontWeight: '600' as const,
  },
  overdueBadge: {
    backgroundColor: '#fff5f5',
    borderWidth: 1,
    borderColor: '#d11a2a',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  overdueBadgeText: {
    fontSize: 10,
    fontWeight: '600' as const,
    color: '#d11a2a',
  },
  editButton: {
    padding: 4,
  },
};

const sheetStyles = {
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.grey,
    borderRadius: 2,
    alignSelf: 'center' as const,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: Colors.black,
    marginBottom: 24,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.black,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.black,
    backgroundColor: Colors.white,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  dateButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 8,
    padding: 12,
    backgroundColor: Colors.white,
  },
  dateButtonText: {
    fontSize: 16,
    color: Colors.black,
    marginLeft: 10,
  },
  clearButton: {
    marginTop: 8,
    alignSelf: 'flex-start' as const,
  },
  clearButtonText: {
    fontSize: 14,
    color: Colors.AppColor,
  },
  buttonContainer: {
    flexDirection: 'row' as const,
    marginTop: 8,
    marginBottom: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  cancelButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.grey,
    marginRight: 8,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.black50,
  },
  saveButton: {
    backgroundColor: Colors.AppColor,
    marginLeft: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
  },
};

const detailsStyles = {
  header: {
    flexDirection: 'row' as const,
    alignItems: 'flex-start' as const,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: Colors.black,
    marginBottom: 8,
  },
  completedBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  completedText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.AppColorSecondory,
    marginLeft: 4,
  },
  closeButton: {
    padding: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.black50,
    textTransform: 'uppercase' as const,
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 16,
    color: Colors.black,
    lineHeight: 24,
  },
  dateRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  dateText: {
    fontSize: 16,
    color: Colors.black,
    marginLeft: 8,
  },
  overdueText: {
    color: '#d11a2a',
    fontWeight: '600' as const,
  },
  actions: {
    marginTop: 8,
  },
  actionButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  completeButton: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: Colors.AppColorSecondory,
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.AppColorSecondory,
    marginLeft: 8,
  },
  editButtonAction: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: Colors.AppColor,
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.AppColor,
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: '#fff5f5',
    borderWidth: 1,
    borderColor: '#d11a2a',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#d11a2a',
    marginLeft: 8,
  },
};

(DoctorAssessment as any).navigationOptions = navigationOptions;

export default DoctorAssessment;