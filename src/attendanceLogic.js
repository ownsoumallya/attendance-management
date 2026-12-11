export const attendanceKey=(date,subjectId,studentId)=>`${date}|${subjectId}|${studentId}`;

// PL is an internship placement and is excluded. Official engagement counts as attended.
export const attendancePercent=(records,studentId)=>{
 const mine=records.filter(r=>r.studentId===studentId&&r.status!=='PL');
 if(!mine.length)return 0;
 return Math.round((mine.filter(r=>r.status==='P'||r.status==='E').length/mine.length)*100);
};

export const filterStudents=(rows,{search='',department='All departments',semester='All semesters',section='All sections'})=>rows.filter(st=>
 `${st.id} ${st.name}`.toLowerCase().includes(search.toLowerCase())&&
 (department==='All departments'||st.department===department)&&
 (semester==='All semesters'||st.semester===semester)&&
 (section==='All sections'||st.section===section)
);

export const attendanceSummary=(rows,threshold=45)=>{
 const eligible=rows.filter(r=>r.status!=='PL');
 return{total:rows.length,present:rows.filter(r=>r.status==='P').length,absent:rows.filter(r=>r.status==='A').length,placed:rows.filter(r=>r.status==='PL').length,engagement:rows.filter(r=>r.status==='E').length,rate:eligible.length?Math.round(rows.filter(r=>r.status==='P'||r.status==='E').length/eligible.length*100):0,belowThreshold:eligible.length>0&&(eligible.filter(r=>r.status==='P'||r.status==='E').length/eligible.length*100)<threshold};
};
