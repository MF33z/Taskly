
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert
} from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Organiser ma journée', done: false },
    { id: 2, title: 'Faire mes devoirs', done: false },
    { id: 3, title: 'Ranger ma chambre', done: true },
  ]);

  const [newTask, setNewTask] = useState('');
  const [tab, setTab] = useState('Accueil');
  const [filter, setFilter] = useState('Toutes');

  const completed = tasks.filter(task => task.done).length;
  const remaining = tasks.length - completed;

  const addTask = () => {
    const title = newTask.trim();

    if (!title) return;

    setTasks(previous => [
      ...previous,
      {
        id: Date.now().toString(),
        title,
        done: false
      }
    ]);

    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    Alert.alert(
      'Supprimer cette tâche ?',
      'Cette action est définitive.',
      [
        {
          text: 'Annuler',
          style: 'cancel'
        },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            setTasks(previous =>
              previous.filter(task => task.id !== id)
            );
          }
        }
      ]
    );
  };

  const renderTask = (task) => (
    <View key={task.id} style={styles.task}>
      <Pressable
        style={styles.taskMain}
        onPress={() => toggleTask(task.id)}
      >
        <View style={[
          styles.checkbox,
          task.done && styles.checked
        ]}>
          {task.done && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>

        <Text style={[
          styles.taskTitle,
          task.done && styles.done
        ]}>
          {task.title}
        </Text>
      </Pressable>

      <Pressable
        style={styles.deleteButton}
        onPress={() => deleteTask(task.id)}
        hitSlop={8}
      >
        <Text style={styles.deleteIcon}>×</Text>
      </Pressable>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>✓</Text>
      </View>
      <Text style={styles.brand}>Taskly</Text>
      <View style={{ flex: 1 }} />
      <Text style={styles.date}>MON ESPACE</Text>
    </View>
  );

  const renderHome = () => (
    <>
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
            {
              width: `${tasks.length
                ? completed / tasks.length * 100
                : 0}%`
            }
          ]} />
        </View>

        <Text style={styles.progressHint}>
          {remaining === 0 && tasks.length > 0
            ? 'Bravo, toutes les tâches sont terminées ! 🎉'
            : `${remaining} tâche(s) restante(s). Continue comme ça !`}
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
          returnKeyType="done"
        />

        <Pressable
          style={styles.addButton}
          onPress={addTask}
        >
          <Text style={styles.addText}>+</Text>
        </Pressable>
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.emptyText}>
          Aucune tâche pour le moment. Ajoute-en une !
        </Text>
      ) : (
        tasks.slice(0, 4).map(renderTask)
      )}

      {tasks.length > 4 && (
        <Pressable
          style={styles.moreButton}
          onPress={() => setTab('Planning')}
        >
          <Text style={styles.moreText}>
            Voir toutes les tâches →
          </Text>
        </Pressable>
      )}

      <View style={styles.quote}>
        <Text style={styles.quoteText}>
          « Les petits pas font les grandes réussites. »
        </Text>
        <Text style={styles.quoteAuthor}>— TASKLY</Text>
      </View>
    </>
  );

  const renderPlanning = () => {
    const filteredTasks = tasks.filter(task => {
      if (filter === 'À faire') return !task.done;
      if (filter === 'Terminées') return task.done;
      return true;
    });

    return (
      <>
        <Text style={styles.pageTitle}>Mon planning</Text>
        <Text style={styles.subtitle}>
          Organise et suis toutes tes tâches.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.smallStat}>
            <Text style={styles.statNumber}>{remaining}</Text>
            <Text style={styles.statLabel}>À faire</Text>
          </View>

          <View style={styles.smallStat}>
            <Text style={styles.statNumber}>{completed}</Text>
            <Text style={styles.statLabel}>Terminées</Text>
          </View>

          <View style={styles.smallStat}>
            <Text style={styles.statNumber}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        <View style={styles.filterRow}>
          {['Toutes', 'À faire', 'Terminées'].map(item => (
            <Pressable
              key={item}
              style={[
                styles.filterButton,
                filter === item && styles.filterActive
              ]}
              onPress={() => setFilter(item)}
            >
              <Text style={[
                styles.filterText,
                filter === item && styles.filterTextActive
              ]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        {filteredTasks.length === 0 ? (
          <Text style={styles.emptyText}>
            Aucune tâche dans cette catégorie.
          </Text>
        ) : (
          filteredTasks.map(renderTask)
        )}
      </>
    );
  };

  const renderProfile = () => (
    <>
      <Text style={styles.pageTitle}>Mon profil</Text>
      <Text style={styles.subtitle}>
        Ton espace personnel Taskly.
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.avatarText}>T</Text>
        </View>
        <Text style={styles.profileName}>Utilisateur Taskly</Text>
        <Text style={styles.profileDescription}>
          Chaque jour est une nouvelle occasion d'avancer.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Mes statistiques</Text>

      <View style={styles.profileStat}>
        <Text style={styles.profileStatLabel}>Tâches créées</Text>
        <Text style={styles.profileStatValue}>{tasks.length}</Text>
      </View>

      <View style={styles.profileStat}>
        <Text style={styles.profileStatLabel}>Tâches terminées</Text>
        <Text style={styles.profileStatValue}>{completed}</Text>
      </View>

      <View style={styles.profileStat}>
        <Text style={styles.profileStatLabel}>Tâches restantes</Text>
        <Text style={styles.profileStatValue}>{remaining}</Text>
      </View>

      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>À propos de Taskly</Text>
        <Text style={styles.aboutText}>
          Taskly t'aide à organiser tes journées,
          suivre tes objectifs et rester motivé.
        </Text>
        <Text style={styles.version}>Version 1.1</Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {renderHeader()}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {tab === 'Accueil' && renderHome()}
          {tab === 'Planning' && renderPlanning()}
          {tab === 'Profil' && renderProfile()}
        </ScrollView>

        <View style={styles.navigation}>
          {[
            { name: 'Accueil', icon: '⌂' },
            { name: 'Planning', icon: '▦' },
            { name: 'Profil', icon: '○' }
          ].map(item => (
            <Pressable
              key={item.name}
              style={styles.navItem}
              onPress={() => setTab(item.name)}
            >
              <Text style={[
                styles.navIcon,
                tab === item.name && styles.activeNav
              ]}>
                {item.icon}
              </Text>

              <Text style={[
                styles.navLabel,
                tab === item.name && styles.activeNav
              ]}>
                {item.name}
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
  scrollContent: {
    paddingBottom: 25,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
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
    marginBottom: 22,
  },
  pageTitle: {
    color: '#29233B',
    fontSize: 29,
    fontWeight: '800',
    marginTop: 5,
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
    marginBottom: 14,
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
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  taskMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 28,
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
  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFF0F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  deleteIcon: {
    color: '#D96D83',
    fontSize: 25,
    lineHeight: 28,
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
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  smallStat: {
    flex: 1,
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 15,
    alignItems: 'center',
  },
  statNumber: {
    color: '#7250C8',
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    color: '#92879F',
    fontSize: 11,
    marginTop: 5,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  filterActive: {
    backgroundColor: '#7250C8',
  },
  filterText: {
    color: '#92879F',
    fontSize: 11,
    fontWeight: '600',
  },
  filterTextActive: {
    color: 'white',
  },
  emptyText: {
    color: '#92879F',
    textAlign: 'center',
    padding: 25,
    lineHeight: 22,
  },
  moreButton: {
    padding: 12,
    alignItems: 'center',
  },
  moreText: {
    color: '#7250C8',
    fontWeight: '700',
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  profileAvatar: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#E9DFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#7250C8',
    fontSize: 32,
    fontWeight: '800',
  },
  profileName: {
    color: '#29233B',
    fontSize: 18,
    fontWeight: '800',
  },
  profileDescription: {
    color: '#92879F',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 7,
  },
  profileStat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 14,
    marginBottom: 9,
  },
  profileStatLabel: {
    color: '#92879F',
    fontSize: 13,
  },
  profileStatValue: {
    color: '#7250C8',
    fontWeight: '800',
    fontSize: 15,
  },
  aboutCard: {
    backgroundColor: '#E9DFFF',
    padding: 20,
    borderRadius: 17,
    marginTop: 20,
  },
  aboutTitle: {
    color: '#7250C8',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  aboutText: {
    color: '#7250C8',
    fontSize: 13,
    lineHeight: 20,
  },
  version: {
    color: '#9276D2',
    fontSize: 11,
    marginTop: 14,
  },
});

