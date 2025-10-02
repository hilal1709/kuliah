'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface Task {
  id: number
  text: string
  completed: boolean
  dueDate?: string
}

interface CourseData {
  name: string
  code: string
  room: string
  lecturer: string
  tasks: Task[]
}

export default function Home() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [newTask, setNewTask] = useState('')
  const [newDueDate, setNewDueDate] = useState('')

  // Data mata kuliah dengan tugas
  const [coursesData, setCoursesData] = useState<{ [key: string]: CourseData }>({
    'Manajemen Proyek TI': {
      name: 'Manajemen Proyek TI',
      code: 'G3 R2',
      room: 'PTA',
      lecturer: 'PTA',
      tasks: []
    },
    'Simulasi & Redesain Proses Bisnis': {
      name: 'Simulasi & Redesain Proses Bisnis',
      code: 'M 40',
      room: 'UAI',
      lecturer: 'UAI',
      tasks: []
    },
    'Sistem Dinamik': {
      name: 'Sistem Dinamik',
      code: 'Lab 3 (CM 301)',
      room: 'PTA',
      lecturer: 'PTA',
      tasks: []
    },
    'Penambangan Data': {
      name: 'Penambangan Data',
      code: 'Lab 206',
      room: 'BMR',
      lecturer: 'BMR',
      tasks: []
    },
    'Visualisasi dan Analisis Data': {
      name: 'Visualisasi dan Analisis Data',
      code: 'Lab 206',
      room: 'BMR / ADP',
      lecturer: 'BMR / ADP',
      tasks: []
    },
    'Audit TI': {
      name: 'Audit TI',
      code: 'LAT 205',
      room: 'PTA',
      lecturer: 'PTA',
      tasks: []
    },
    'Perencanaan Strategis SI': {
      name: 'Perencanaan Strategis SI',
      code: 'CM 204',
      room: 'GPP',
      lecturer: 'GPP',
      tasks: []
    },
    'Pengantar Ekonomi dan Bisnis': {
      name: 'Pengantar Ekonomi dan Bisnis',
      code: 'CM 202',
      room: 'PTA',
      lecturer: 'PTA',
      tasks: []
    },
    'Kewarganegaraan': {
      name: 'Kewarganegaraan',
      code: 'CM 101',
      room: 'KWN',
      lecturer: 'KWN',
      tasks: []
    }
  })

  const schedule = [
    {
      day: 'Senin',
      classes: [
        { name: 'Manajemen Proyek TI', time: '07:30 - 08:20', slot: 1, color: '#90EE90' },
        { name: 'Simulasi & Redesain Proses Bisnis', time: '10:00 - 11:40', slot: 4, span: 2, color: '#DA70D6' },
        { name: 'Simulasi & Redesain Proses Bisnis', time: '14:10 - 15:00', slot: 7, color: '#DA70D6' }
      ]
    },
    {
      day: 'Selasa',
      classes: [
        { name: 'Sistem Dinamik', time: '10:10 - 10:00', slot: 3, span: 2, color: '#90EE90' },
        { name: 'Penambangan Data', time: '13:20 - 14:10', slot: 7, color: '#6495ED' },
        { name: 'Penambangan Data', time: '16:20 - 17:10', slot: 9, color: '#6495ED' }
      ]
    },
    {
      day: 'Rabu',
      classes: [
        { name: 'Visualisasi dan Analisis Data', time: '14:10 - 15:00', slot: 7, color: '#6495ED' },
        { name: 'Visualisasi dan Analisis Data', time: '15:00 - 15:50', slot: 8, color: '#7FFF00' },
        { name: 'Audit TI', time: '16:20 - 18:00', slot: 10, span: 2, color: '#DA70D6' }
      ]
    },
    {
      day: 'Kamis',
      classes: [
        { name: 'Pengantar Ekonomi dan Bisnis', time: '07:30 - 08:20', slot: 1, color: '#90EE90' },
        { name: 'Perencanaan Strategis SI', time: '14:10 - 15:50', slot: 7, span: 2, color: '#00CED1' }
      ]
    },
    {
      day: 'Jumat',
      classes: [
        { name: 'Kewarganegaraan', time: '07:30 - 08:20', slot: 1, color: '#FFFF99' }
      ]
    },
    {
      day: 'Sabtu',
      classes: []
    }
  ]

  const addTask = (courseName: string) => {
    if (newTask.trim() === '') return

    const newTaskObj: Task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      dueDate: newDueDate || undefined
    }

    setCoursesData(prev => ({
      ...prev,
      [courseName]: {
        ...prev[courseName],
        tasks: [...prev[courseName].tasks, newTaskObj]
      }
    }))

    setNewTask('')
    setNewDueDate('')
  }

  const toggleTask = (courseName: string, taskId: number) => {
    setCoursesData(prev => ({
      ...prev,
      [courseName]: {
        ...prev[courseName],
        tasks: prev[courseName].tasks.map(task =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      }
    }))
  }

  const deleteTask = (courseName: string, taskId: number) => {
    setCoursesData(prev => ({
      ...prev,
      [courseName]: {
        ...prev[courseName],
        tasks: prev[courseName].tasks.filter(task => task.id !== taskId)
      }
    }))
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Jadwal Kuliah Semester Gasal T.A. 2025/2026</h1>
        <h2>SI-5A</h2>
      </header>

      <div className={styles.mainContent}>
        <div className={styles.scheduleSection}>
          <h3>Jadwal Mingguan</h3>
          <div className={styles.scheduleGrid}>
            {schedule.map((day) => (
              <div key={day.day} className={styles.dayRow}>
                <div className={styles.dayLabel}>{day.day}</div>
                <div className={styles.classesContainer}>
                  {day.classes.length > 0 ? (
                    day.classes.map((cls, idx) => (
                      <div
                        key={idx}
                        className={styles.classCard}
                        style={{ backgroundColor: cls.color }}
                        onClick={() => setSelectedCourse(cls.name)}
                      >
                        <div className={styles.className}>{cls.name}</div>
                        <div className={styles.classTime}>{cls.time}</div>
                        <div className={styles.classInfo}>
                          {coursesData[cls.name]?.code} - {coursesData[cls.name]?.room}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className={styles.noClass}>Tidak ada kelas</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.todoSection}>
          <h3>Daftar Tugas</h3>
          {selectedCourse ? (
            <div className={styles.todoContainer}>
              <div className={styles.courseHeader}>
                <h4>{selectedCourse}</h4>
                <button 
                  className={styles.closeBtn}
                  onClick={() => setSelectedCourse(null)}
                >
                  ✕
                </button>
              </div>
              
              <div className={styles.courseInfo}>
                <p><strong>Kode:</strong> {coursesData[selectedCourse]?.code}</p>
                <p><strong>Ruang:</strong> {coursesData[selectedCourse]?.room}</p>
                <p><strong>Dosen:</strong> {coursesData[selectedCourse]?.lecturer}</p>
              </div>

              <div className={styles.addTaskForm}>
                <input
                  type="text"
                  placeholder="Tambah tugas baru..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask(selectedCourse)}
                  className={styles.taskInput}
                />
                <input
                  type="date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className={styles.dateInput}
                />
                <button 
                  onClick={() => addTask(selectedCourse)}
                  className={styles.addBtn}
                >
                  Tambah
                </button>
              </div>

              <div className={styles.tasksList}>
                {coursesData[selectedCourse]?.tasks.length > 0 ? (
                  coursesData[selectedCourse].tasks.map(task => (
                    <div key={task.id} className={styles.taskItem}>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(selectedCourse, task.id)}
                        className={styles.taskCheckbox}
                      />
                      <div className={styles.taskContent}>
                        <span className={task.completed ? styles.taskCompleted : ''}>
                          {task.text}
                        </span>
                        {task.dueDate && (
                          <span className={styles.taskDueDate}>
                            📅 {new Date(task.dueDate).toLocaleDateString('id-ID')}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => deleteTask(selectedCourse, task.id)}
                        className={styles.deleteBtn}
                      >
                        🗑️
                      </button>
                    </div>
                  ))
                ) : (
                  <p className={styles.noTasks}>Belum ada tugas</p>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.selectPrompt}>
              <p>👈 Klik pada mata kuliah di jadwal untuk melihat dan mengelola tugas</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.allCoursesSection}>
        <h3>Semua Mata Kuliah</h3>
        <div className={styles.coursesGrid}>
          {Object.keys(coursesData).map(courseName => (
            <div
              key={courseName}
              className={styles.courseCard}
              onClick={() => setSelectedCourse(courseName)}
            >
              <h4>{courseName}</h4>
              <p>{coursesData[courseName].code}</p>
              <div className={styles.taskCount}>
                {coursesData[courseName].tasks.length} tugas
                {coursesData[courseName].tasks.filter(t => t.completed).length > 0 && (
                  <span className={styles.completedCount}>
                    {' '}({coursesData[courseName].tasks.filter(t => t.completed).length} selesai)
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
