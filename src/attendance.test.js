import { describe, expect, it } from 'vitest';
import { attendanceSlice, fetchStudents, saveAttendance, studentsSlice, selectFilteredStudents } from './main.jsx';
import { attendanceKey, attendancePercent, attendanceSummary, filterStudents } from './attendanceLogic.js';

describe('attendance reducer and async request states',()=>{
 it('updates a same-day student-subject mark instead of creating a duplicate',()=>{
  const key=attendanceKey('2025-09-04','CS201','STU-001');
  let state=attendanceSlice.reducer(undefined,attendanceSlice.actions.markAttendance({date:'2025-09-04',subjectId:'CS201',studentId:'STU-001',status:'A'}));
  state=attendanceSlice.reducer(state,attendanceSlice.actions.markAttendance({date:'2025-09-04',subjectId:'CS201',studentId:'STU-001',status:'P'}));
  expect(state.ids).toEqual([key]);
  expect(state.entities[key].status).toBe('P');
 });

 it('handles pending, fulfilled, and rejected student fetch actions',()=>{
  const pending=studentsSlice.reducer(undefined,fetchStudents.pending('req-1'));
  expect(pending.status).toBe('loading');
  const fulfilled=studentsSlice.reducer(pending,fetchStudents.fulfilled([{id:'STU-001',name:'Ari'}],'req-1'));
  expect(fulfilled.status).toBe('succeeded');
  expect(fulfilled.entities['STU-001'].name).toBe('Ari');
  const rejected=studentsSlice.reducer(undefined,fetchStudents.rejected(new Error('offline'),'req-2'));
  expect(rejected.status).toBe('failed');
 });

 it('handles async attendance save states',()=>{
  const pending=attendanceSlice.reducer(undefined,saveAttendance.pending('save-1'));
  expect(pending.saveStatus).toBe('loading');
  const fulfilled=attendanceSlice.reducer(pending,saveAttendance.fulfilled({records:[],savedAt:'now'},'save-1'));
  expect(fulfilled.saveStatus).toBe('succeeded');
  expect(fulfilled.lastSaved).toBe('now');
  const rejected=attendanceSlice.reducer(undefined,saveAttendance.rejected(new Error('offline'),'save-2','arg','offline'));
  expect(rejected.saveStatus).toBe('failed');
  expect(rejected.error).toBe('offline');
 });
});

describe('derived student and attendance calculations',()=>{
 const roster=[
  {id:'STU-001',name:'Ari Chen',department:'Computer Science',semester:'Semester 4',section:'A'},
  {id:'STU-002',name:'Mina Patel',department:'Design',semester:'Semester 3',section:'B'}
 ];
 it('filters by student name or ID and class attributes',()=>{
  expect(filterStudents(roster,{search:'stu-002'}).map(x=>x.name)).toEqual(['Mina Patel']);
  expect(filterStudents(roster,{department:'Computer Science',semester:'Semester 4',section:'A'})).toEqual([roster[0]]);
 });
 it('memoized selector returns the expected roster subset',()=>{
  const state={students:{ids:roster.map(s=>s.id),entities:Object.fromEntries(roster.map(s=>[s.id,s]))},filters:{search:'ari',department:'All departments',semester:'All semesters',section:'All sections'}};
  expect(selectFilteredStudents(state)).toEqual([roster[0]]);
 });
 it('counts P and E as attended, excludes PL, and flags under-threshold rates',()=>{
  const rows=[{studentId:'STU-001',status:'P'},{studentId:'STU-001',status:'A'},{studentId:'STU-001',status:'PL'},{studentId:'STU-001',status:'E'}];
  expect(attendancePercent(rows,'STU-001')).toBe(67);
  expect(attendanceSummary(rows,70)).toMatchObject({total:4,present:1,absent:1,placed:1,engagement:1,rate:67,belowThreshold:true});
 });
});
