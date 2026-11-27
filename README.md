# Taskly

import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable,
  ScrollView, StyleSheet, SafeAreaView
} from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Organiser ma journée', done: false },
    { id: 2, title: 'Faire mes devoirs', done: false },
    { id: 3, title: 'Ranger ma chambre', done: true },
  ]);

  const [newTask, setNewTask] = useState('');
  const [tab, setTab] = useState('Accueil');

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask.trim(), done: false }
    ]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const completed = tasks.filter(t => t.done).length;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>✓</Text>
            </View>
            <Text style={styles.brand}>Taskly</Text>
            <View style={{ flex: 1 }} />
            <Text style={styles.date}>MON ESPACE</Text>
          </View>

          <View style={styles.welcome}>
            <Text style={styles.hello}>Bonjour ! 👋</Text>
            <Text style={styles.subtitle}>
              Prêt à accomplir de belles choses ?
            </Text>
          </View>

          <View style={styles.progressCard}>
            <Text style={styles.cardLabel}>MA PROGRESSION</Text>
            <View style={styles.progressRow}>
              <Text style={styles.progressNumber}>
                {completed}/{tasks.length}
              </Text>
              <Text style={styles.progressPercent}>
                {tasks.length
                  ? Math.round(completed / tasks.length * 100)
                  : 0} %
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[
                styles.fill,
                { width: `${tasks.length
                  ? completed / tasks.length * 100 : 0}%` }
              ]} />
            </View>
            <Text style={styles.progressHint}>
              Continue comme ça, tu avances !
            </Text>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Mes tâches</Text>
            <Text style={styles.taskCount}>
              {tasks.length} tâches
            </Text>
          </View>

          <View style={styles.addCard}>
            <TextInput
              style={styles.input}
              placeholder="Ajouter une tâche..."
              placeholderTextColor="#A69BB8"
              value={newTask}
              onChangeText={setNewTask}
              onSubmitEditing={addTask}
            />
            <Pressable style={styles.addButton} onPress={addTask}>
              <Text style={styles.addText}>+</Text>
            </Pressable>
          </View>

          {tasks.map(task => (
            <Pressable
              key={task.id}
              style={styles.task}
              onPress={() => toggleTask(task.id)}
            >
              <View style={[
                styles.checkbox,
                task.done && styles.checked
              ]}>
                {task.done && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={[
                styles.taskTitle,
                task.done && styles.done
              ]}>
                {task.title}
              </Text>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}

          <View style={styles.quote}>
            <Text style={styles.quoteText}>
              « Les petits pas font les grandes réussites. »
            </Text>
            <Text style={styles.quoteAuthor}>— TASKLY</Text>
          </View>
        </ScrollView>

        <View style={styles.navigation}>
          {['Accueil', 'Planning', 'Profil'].map((item, index) => (
            <Pressable
              key={item}
              style={styles.navItem}
              onPress={() => setTab(item)}
            >
              <Text style={[
                styles.navIcon,
                tab === item && styles.activeNav
              ]}>
                {['⌂', '▦', '○'][index]}
              </Text>
              <Text style={[
                styles.navLabel,
                tab === item && styles.activeNav
              ]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8F6FF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 35,
  },
  logo: {
    backgroundColor: '#7250C8',
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },
  brand: {
    color: '#29233B',
    fontSize: 23,
    fontWeight: '800',
    marginLeft: 10,
  },
  date: {
    color: '#A69BB8',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  welcome: {
    marginBottom: 24,
  },
  hello: {
    color: '#29233B',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#92879F',
    fontSize: 14,
    marginTop: 7,
  },
  progressCard: {
    backgroundColor: '#7250C8',
    borderRadius: 22,
    padding: 22,
    marginBottom: 30,
  },
  cardLabel: {
    color: '#E9DFFF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 15,
  },
  progressNumber: {
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
  },
  progressPercent: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
  track: {
    height: 7,
    backgroundColor: '#9276D2',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 10,
  },
  progressHint: {
    color: '#E9DFFF',
    fontSize: 12,
    marginTop: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#29233B',
  },
  taskCount: {
    color: '#A98BE8',
    fontSize: 12,
  },
  addCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 7,
    alignItems: 'center',
    marginBottom: 13,
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#29233B',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#7250C8',
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    color: 'white',
    fontSize: 27,
    lineHeight: 30,
  },
  task: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 15,
    marginBottom: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#C8B6EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    backgroundColor: '#7250C8',
    borderColor: '#7250C8',
  },
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
  },
  taskTitle: {
    flex: 1,
    marginLeft: 13,
    color: '#29233B',
    fontSize: 14,
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#A69BB8',
  },
  arrow: {
    color: '#C8B6EA',
    fontSize: 23,
  },
  quote: {
    backgroundColor: '#E9DFFF',
    padding: 20,
    borderRadius: 17,
    marginTop: 18,
    marginBottom: 25,
  },
  quoteText: {
    color: '#7250C8',
    fontSize: 14,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    color: '#9276D2',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 9,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#F0EBF8',
    marginHorizontal: -22,
  },
  navItem: {
    alignItems: 'center',
    minWidth: 65,
  },
  navIcon: {
    fontSize: 23,
    color: '#B9AEC9',
  },
  navLabel: {
    fontSize: 10,
    color: '#B9AEC9',
    marginTop: 3,
  },
  activeNav: {
    color: '#7250C8',
    fontWeight: 'bold',
  },
});
